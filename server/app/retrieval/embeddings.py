import hashlib
import math
import re
from typing import Sequence

import numpy as np

EMBEDDING_DIM = 384
TOKEN_RE = re.compile(r"[a-z0-9_+#.-]{2,}")


def tokenize_for_search(text: str) -> list[str]:
    return TOKEN_RE.findall((text or "").lower())


def embed_texts_local(texts: Sequence[str], dim: int = EMBEDDING_DIM) -> np.ndarray:
    """
    Deterministic L2-normalized 384-dim signed feature-hashing embeddings over
    unigrams and character 3-grams so FAISS IndexFlatIP works accurately zero-dependency offline.
    """
    vectors = np.zeros((len(texts), dim), dtype=np.float32)

    for row_idx, raw_text in enumerate(texts):
        tokens = tokenize_for_search(raw_text)
        if not tokens:
            vectors[row_idx, 0] = 1.0
            continue

        for tok in tokens:
            _accumulate_feature(vectors, row_idx, tok, weight=1.0, dim=dim)
            if len(tok) >= 4:
                for i in range(len(tok) - 2):
                    _accumulate_feature(vectors, row_idx, f"~{tok[i:i+3]}", weight=0.35, dim=dim)

        for i in range(len(tokens) - 1):
            _accumulate_feature(vectors, row_idx, f"{tokens[i]}_{tokens[i+1]}", weight=0.85, dim=dim)

        norm = float(np.linalg.norm(vectors[row_idx]))
        if norm > 1e-8:
            vectors[row_idx] /= norm
        else:
            vectors[row_idx, 0] = 1.0

    return vectors


def _accumulate_feature(
    matrix: np.ndarray,
    row_idx: int,
    feature: str,
    weight: float,
    dim: int,
) -> None:
    digest = hashlib.blake2b(feature.encode("utf-8"), digest_size=8).digest()
    bucket = int.from_bytes(digest[:4], "little") % dim
    sign = 1.0 if (digest[4] & 1) == 0 else -1.0
    matrix[row_idx, bucket] += sign * weight * (1.0 / math.sqrt(len(feature) + 1.0))
