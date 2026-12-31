import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import StreamingResponse

from app.core.config import get_settings
from app.ingestion.pipeline import chunk_text, extract_text_from_bytes, validate_upload
from app.schemas.chat import ChatRequest, ContactRequest, DocLabQARequest, PromptLabRequest
from app.services.llm_service import stream_chat_response

router = APIRouter(prefix="/api")


@router.get("/health")
async def health_check(request: Request):
    store = request.app.state.vector_store
    return {
        "status": "ok",
        "indexed_chunks": len(store._chunks),
    }


@router.post("/chat")
async def chat_endpoint(payload: ChatRequest, request: Request):
    settings = get_settings()
    store = request.app.state.vector_store
    history = [{"role": h.role, "content": h.content} for h in payload.history]

    return StreamingResponse(
        stream_chat_response(
            message=payload.message,
            mode=payload.mode,
            project_id=payload.project_id,
            history=history,
            store=store,
            settings=settings,
        ),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    )


@router.post("/rag/ingest")
async def ingest_document(
    request: Request,
    file: UploadFile = File(...),
    project_id: Optional[str] = Form(default=None),
):
    settings = get_settings()
    content = await file.read()
    try:
        validate_upload(file.filename or "upload.txt", len(content), settings.max_upload_size_mb)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    text = extract_text_from_bytes(file.filename or "upload.txt", content)
    if not text:
        raise HTTPException(status_code=400, detail="No readable text extracted from file.")

    chunks = chunk_text(
        text=text,
        source=file.filename or "upload.txt",
        default_project_id=project_id,
    )
    added = request.app.state.vector_store.add_chunks(chunks)
    return {"status": "ingested", "filename": file.filename, "chunks_added": added}


@router.post("/lab/prompt")
async def lab_prompt(payload: PromptLabRequest):
    settings = get_settings()
    if settings.llm_provider.lower() == "openai" and settings.openai_api_key:
        try:
            from langchain_openai import ChatOpenAI
            from langchain_core.messages import HumanMessage, SystemMessage

            llm = ChatOpenAI(
                model=settings.openai_model,
                api_key=settings.openai_api_key,
                temperature=payload.temperature,
            )
            res = await llm.ainvoke(
                [SystemMessage(content=payload.system_prompt), HumanMessage(content=payload.user_prompt)]
            )
            return {"response": str(res.content), "mode": "live"}
        except Exception as exc:
            raise HTTPException(status_code=502, detail=f"LLM error: {exc}")

    return {
        "mode": "simulated",
        "response": (
            f"[Simulated Response | temp={payload.temperature}]\n"
            f"System instruction received: \"{payload.system_prompt[:80]}...\"\n"
            f"For \"{payload.user_prompt}\": Configure OPENAI_API_KEY in backend/.env to run live LLM completions."
        ),
    }


@router.post("/lab/doc-qa")
async def lab_doc_qa(payload: DocLabQARequest):
    chunks = chunk_text(payload.document_text, source="lab_uploaded_doc", chunk_size=400, overlap=60)
    if not chunks:
        raise HTTPException(status_code=400, detail="Document text is empty.")

    # Score chunks against question
    from app.rag.vector_store import _cosine_tf_score, _tokenize

    q_tokens = _tokenize(payload.question)
    scored = sorted(
        [(_cosine_tf_score(q_tokens, c.text), c) for c in chunks],
        key=lambda x: x[0],
        reverse=True,
    )
    top_chunk = scored[0][1]

    return {
        "mode": "simulated",
        "answer": f"Grounded excerpt from your document:\n\n{top_chunk.text}",
        "citations": [{"source": top_chunk.metadata["source"], "section": top_chunk.metadata["section"]}],
    }


@router.post("/contact")
async def contact_endpoint(payload: ContactRequest):
    data_dir = Path("data")
    data_dir.mkdir(parents=True, exist_ok=True)
    record = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "name": payload.name,
        "email": payload.email,
        "subject": payload.subject,
        "inquiry_type": payload.inquiry_type,
        "message": payload.message,
    }
    with (data_dir / "submissions.jsonl").open("a", encoding="utf-8") as f:
        f.write(json.dumps(record) + "\n")

    return {
        "status": "received",
        "message": "Thank you! Your message has been received by MJ's portfolio backend.",
    }
