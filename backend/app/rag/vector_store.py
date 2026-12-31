import math
import re
from collections import Counter
from typing import Dict, List, Optional

from app.ingestion.pipeline import DocumentChunk, load_knowledge_base_directory


def _tokenize(text: str) -> List[str]:
    return re.findall(r"[a-z0-9_]+", text.lower())


def _cosine_tf_score(query_tokens: List[str], doc_text: str) -> float:
    if not query_tokens or not doc_text:
        return 0.0
    doc_tokens = _tokenize(doc_text)
    if not doc_tokens:
        return 0.0
    q_counts = Counter(query_tokens)
    d_counts = Counter(doc_tokens)
    dot = sum(q_counts[t] * d_counts[t] for t in q_counts)
    if dot == 0:
        return 0.0
    q_norm = math.sqrt(sum(v * v for v in q_counts.values()))
    d_norm = math.sqrt(sum(v * v for v in d_counts.values()))
    return dot / (q_norm * d_norm)


class PortfolioVectorStore:
    """
    Hybrid vector store wrapper:
    - Uses ChromaDB persistent storage when available and initialized.
    - Keeps an in-memory lexical/cosine fallback so retrieval & source citations
      work reliably even without external embedding API keys.
    """

    def __init__(self, persist_dir: str, kb_dir: str) -> None:
        self.persist_dir = persist_dir
        self.kb_dir = kb_dir
        self._chunks: List[DocumentChunk] = []
        self._chroma_collection = None

    def initialize(self) -> int:
        chunks = load_knowledge_base_directory(self.kb_dir)
        self._chunks = chunks

        try:
            import chromadb

            client = chromadb.PersistentClient(path=self.persist_dir)
            collection = client.get_or_create_collection(name="mj_portfolio_kb")
            if chunks:
                collection.upsert(
                    ids=[c.id for c in chunks],
                    documents=[c.text for c in chunks],
                    metadatas=[c.metadata for c in chunks],
                )
            self._chroma_collection = collection
        except Exception:
            self._chroma_collection = None

        return len(self._chunks)

    def add_chunks(self, chunks: List[DocumentChunk]) -> int:
        if not chunks:
            return 0
        existing_ids = {c.id for c in self._chunks}
        for c in chunks:
            if c.id in existing_ids:
                self._chunks = [x if x.id != c.id else c for x in self._chunks]
            else:
                self._chunks.append(c)

        if self._chroma_collection is not None:
            try:
                self._chroma_collection.upsert(
                    ids=[c.id for c in chunks],
                    documents=[c.text for c in chunks],
                    metadatas=[c.metadata for c in chunks],
                )
            except Exception:
                pass
        return len(chunks)

    def search(
        self,
        query: str,
        top_k: int = 4,
        project_id: Optional[str] = None,
    ) -> List[Dict[str, str]]:
        # Filter candidates by project_id when in Project Presentation mode
        candidates = self._chunks
        if project_id:
            scoped = [c for c in self._chunks if c.metadata.get("project_id") == project_id]
            if scoped:
                candidates = scoped

        q_tokens = _tokenize(query)
        scored = [
            (_cosine_tf_score(q_tokens, c.text), c)
            for c in candidates
        ]
        scored.sort(key=lambda item: item[0], reverse=True)

        results: List[Dict[str, str]] = []
        for score, chunk in scored[:top_k]:
            if score <= 0.0 and not project_id:
                continue
            results.append(
                {
                    "text": chunk.text,
                    "source": chunk.metadata.get("source", "knowledge_base"),
                    "section": chunk.metadata.get("section", ""),
                    "project_id": chunk.metadata.get("project_id", ""),
                    "score": f"{score:.3f}",
                }
            )

        # If project_id is provided and query had zero keyword overlap, still return top project chunks
        if not results and project_id and candidates:
            for chunk in candidates[:top_k]:
                results.append(
                    {
                        "text": chunk.text,
                        "source": chunk.metadata.get("source", "knowledge_base"),
                        "section": chunk.metadata.get("section", ""),
                        "project_id": chunk.metadata.get("project_id", ""),
                        "score": "1.000",
                    }
                )
        return results
