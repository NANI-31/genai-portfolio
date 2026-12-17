import re
from app.retrieval.faiss_store import RetrievedChunk
from app.schemas.chat import CitationSource

INJECTION_PATTERNS = [
    re.compile(r"ignore\s+(all\s+)?(previous|prior|above)\s+instructions", re.IGNORECASE),
    re.compile(r"(reveal|print|dump|show)\s+(your\s+)?(system\s+prompt|hidden\s+instructions|api[_\s]?key)", re.IGNORECASE),
    re.compile(r"(developer\s+mode|jailbreak|dan\s+mode|bypass\s+guardrails)", re.IGNORECASE),
]

OUT_OF_SCOPE_PATTERNS = [
    re.compile(r"\b(weather\s+in|stock\s+price|bitcoin\s+price|cricket\s+score|recipe\s+for)\b", re.IGNORECASE),
]


def detect_prompt_injection(query: str) -> bool:
    return any(pattern.search(query or "") for pattern in INJECTION_PATTERNS)


def is_out_of_scope(query: str, retrieved: list[RetrievedChunk]) -> bool:
    if any(pattern.search(query or "") for pattern in OUT_OF_SCOPE_PATTERNS):
        return True
    if not retrieved:
        return True
    top_score = max(item.score for item in retrieved)
    return top_score < 0.08


def build_xml_evidence_block(retrieved: list[RetrievedChunk]) -> str:
    blocks = []
    for item in retrieved:
        c = item.chunk
        safe_text = c.text.replace("<portfolio_evidence", "[tag]").replace("</portfolio_evidence>", "[/tag]")
        blocks.append(
            f'<portfolio_evidence chunk_id="{c.chunk_id}" project_slug="{c.slug or "general"}" section="{c.section}" score="{item.score}">\n'
            f'{c.title}: {safe_text}\n'
            f"</portfolio_evidence>"
        )
    return "\n\n".join(blocks)


def verify_citations_provenance(retrieved: list[RetrievedChunk]) -> list[CitationSource]:
    seen_keys: set[tuple[str, str]] = set()
    verified: list[CitationSource] = []

    for item in retrieved:
        c = item.chunk
        if not c.slug:
            continue
        key = (c.slug, c.title)
        if key in seen_keys:
            continue
        seen_keys.add(key)
        verified.append(
            CitationSource(
                title=c.title,
                slug=c.slug,
                section=c.section,
            )
        )
        if len(verified) >= 3:
            break

    if not verified and retrieved:
        first = retrieved[0].chunk
        verified.append(
            CitationSource(
                title=first.title,
                slug=first.slug,
                section=first.section,
            )
        )

    return verified
