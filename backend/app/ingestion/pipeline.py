import io
import os
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional
from pypdf import PdfReader

ALLOWED_EXTENSIONS = {".md", ".txt", ".pdf"}


@dataclass
class DocumentChunk:
    id: str
    text: str
    metadata: Dict[str, str]


def validate_upload(filename: str, size_bytes: int, max_size_mb: int) -> None:
    ext = Path(filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise ValueError(f"Unsupported file type '{ext}'. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}")
    max_bytes = max_size_mb * 1024 * 1024
    if size_bytes > max_bytes:
        raise ValueError(f"File exceeds maximum allowed size of {max_size_mb} MB.")


def clean_text(raw: str) -> str:
    text = raw.replace("\r\n", "\n")
    text = re.sub(r"\n{3,}", "\n\n", text)
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()


def extract_text_from_bytes(filename: str, content: bytes) -> str:
    ext = Path(filename).suffix.lower()
    if ext == ".pdf":
        reader = PdfReader(io.BytesIO(content))
        pages = [page.extract_text() or "" for page in reader.pages]
        return clean_text("\n\n".join(pages))
    return clean_text(content.decode("utf-8", errors="ignore"))


def chunk_text(
    text: str,
    source: str,
    chunk_size: int = 600,
    overlap: int = 100,
    default_project_id: Optional[str] = None,
) -> List[DocumentChunk]:
    if not text:
        return []

    chunks: List[DocumentChunk] = []
    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    current_section = "General"
    current_project = default_project_id or ""
    buffer = ""
    chunk_idx = 0

    def flush(buf: str) -> None:
        nonlocal chunk_idx
        cleaned = buf.strip()
        if not cleaned:
            return
        chunks.append(
            DocumentChunk(
                id=f"{source}::chunk-{chunk_idx}",
                text=cleaned,
                metadata={
                    "source": source,
                    "section": current_section,
                    "project_id": current_project,
                },
            )
        )
        chunk_idx += 1

    for para in paragraphs:
        if para.startswith("## Project:"):
            flush(buffer)
            buffer = ""
            current_project = para.replace("## Project:", "").strip()
            current_section = current_project
        elif para.startswith("#"):
            flush(buffer)
            buffer = ""
            current_section = para.lstrip("#").strip()

        if len(buffer) + len(para) + 2 <= chunk_size:
            buffer = f"{buffer}\n\n{para}".strip()
        else:
            flush(buffer)
            tail = buffer[-overlap:] if overlap and len(buffer) > overlap else ""
            buffer = f"{tail}\n\n{para}".strip() if tail else para

    flush(buffer)
    return chunks


def load_knowledge_base_directory(directory: str) -> List[DocumentChunk]:
    base = Path(directory)
    if not base.exists():
        return []

    all_chunks: List[DocumentChunk] = []
    for root, _, files in os.walk(base):
        for fname in sorted(files):
            ext = Path(fname).suffix.lower()
            if ext not in ALLOWED_EXTENSIONS:
                continue
            fpath = Path(root) / fname
            raw_bytes = fpath.read_bytes()
            text = extract_text_from_bytes(fname, raw_bytes)
            all_chunks.extend(chunk_text(text, source=fname))
    return all_chunks
