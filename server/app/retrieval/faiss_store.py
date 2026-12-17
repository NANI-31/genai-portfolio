from dataclasses import dataclass

import faiss
import numpy as np

from app.knowledge.portfolio_corpus import KnowledgeChunk, load_portfolio_chunks
from app.retrieval.embeddings import EMBEDDING_DIM, embed_texts_local, tokenize_for_search


@dataclass
class RetrievedChunk:
    chunk: KnowledgeChunk
    score: float
    dense_score: float
    lexical_score: float


class PortfolioVectorStore:
    """In-memory FAISS IndexFlatIP retriever with activeProjectSlug boost and MMR diversity."""

    def __init__(self) -> None:
        self.chunks: list[KnowledgeChunk] = []
        self.vectors: np.ndarray = np.zeros((0, EMBEDDING_DIM), dtype=np.float32)
        self.index: faiss.IndexFlatIP = faiss.IndexFlatIP(EMBEDDING_DIM)
        self.project_slugs: set[str] = set()
        self.rebuild()

    def rebuild(self) -> None:
        self.chunks = load_portfolio_chunks()
        self.project_slugs = {c.slug for c in self.chunks if c.slug}
        corpus_texts = [
            f"{c.title} | {c.section} | {' '.join(c.keywords)} | {c.text}"
            for c in self.chunks
        ]
        self.vectors = embed_texts_local(corpus_texts, dim=EMBEDDING_DIM)
        self.index = faiss.IndexFlatIP(EMBEDDING_DIM)
        if len(self.vectors) > 0:
            self.index.add(self.vectors)

    @property
    def total_chunks(self) -> int:
        return len(self.chunks)

    @property
    def total_projects(self) -> int:
        return len(self.project_slugs)

    def retrieve(
        self,
        query: str,
        active_project_slug: str | None = None,
        top_k: int = 4,
        lambda_mult: float = 0.72,
    ) -> list[RetrievedChunk]:
        if not self.chunks or self.index.ntotal == 0:
            return []

        q_vec = embed_texts_local([query], dim=EMBEDDING_DIM)
        fetch_n = min(len(self.chunks), max(top_k * 3, 10))
        similarities, indices = self.index.search(q_vec, fetch_n)

        q_tokens = set(tokenize_for_search(query))
        candidates: list[tuple[int, float, float, float]] = []

        for sim, idx in zip(similarities[0], indices[0], strict=False):
            if idx < 0 or idx >= len(self.chunks):
                continue
            chunk = self.chunks[int(idx)]
            dense_score = float(max(0.0, sim))

            kw_hits = sum(1 for kw in chunk.keywords if kw in query.lower() or kw in q_tokens)
            text_tokens = set(tokenize_for_search(chunk.text))
            overlap = len(q_tokens & text_tokens) / max(len(q_tokens), 1)
            lexical_score = min(1.0, overlap * 0.6 + kw_hits * 0.16)

            slug_bonus = 0.22 if (active_project_slug and chunk.slug == active_project_slug) else 0.0
            combined = 0.52 * dense_score + 0.48 * lexical_score + slug_bonus
            candidates.append((int(idx), combined, dense_score, lexical_score))

        candidates.sort(key=lambda item: item[1], reverse=True)

        selected: list[RetrievedChunk] = []
        selected_indices: list[int] = []
        pool = list(candidates)

        while pool and len(selected) < top_k:
            best_pos = 0
            best_mmr = -1e9

            for pos, (cand_idx, relevance, _, _) in enumerate(pool):
                if not selected_indices:
                    mmr_score = relevance
                else:
                    cand_vec = self.vectors[cand_idx]
                    max_sim_to_selected = max(
                        float(np.dot(cand_vec, self.vectors[s_idx]))
                        for s_idx in selected_indices
                    )
                    mmr_score = lambda_mult * relevance - (1.0 - lambda_mult) * max_sim_to_selected

                if mmr_score > best_mmr:
                    best_mmr = mmr_score
                    best_pos = pos

            chosen_idx, combined, dense_score, lexical_score = pool.pop(best_pos)
            selected_indices.append(chosen_idx)
            selected.append(
                RetrievedChunk(
                    chunk=self.chunks[chosen_idx],
                    score=round(combined, 4),
                    dense_score=round(dense_score, 4),
                    lexical_score=round(lexical_score, 4),
                )
            )

        return selected


vector_store = PortfolioVectorStore()
