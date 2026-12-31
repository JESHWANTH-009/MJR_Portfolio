import asyncio
import json
from typing import AsyncGenerator, Dict, List, Optional

from app.core.config import Settings
from app.rag.vector_store import PortfolioVectorStore


def route_query(message: str, mode: str, project_id: Optional[str]) -> str:
    """
    Routing layer: decides whether to run project-scoped RAG, portfolio RAG,
    or general conversational greeting handling.
    """
    lower = message.lower().strip()
    if mode == "project" and project_id:
        return "project_rag"
    greetings = {"hi", "hello", "hey", "good morning", "good evening"}
    if lower in greetings:
        return "general_greeting"
    return "portfolio_rag"


def _build_system_prompt(mode: str, context_chunks: List[Dict[str, str]]) -> str:
    context_block = "\n\n".join(
        f"[Source: {c['source']} | Section: {c.get('section', 'General')}]\n{c['text']}"
        for c in context_chunks
    )
    if not context_block:
        context_block = "No matching portfolio documents were retrieved."

    mode_instruction = {
        "explore": "You are MJ's Interactive Digital Twin guiding a visitor through MJ's portfolio.",
        "project": "You are MJ's Digital Twin presenting a specific project. Ground your explanation strictly in the retrieved project documentation.",
        "ask": "You are MJ's AI Portfolio Assistant answering visitor questions accurately.",
    }.get(mode, "You are MJ's AI Portfolio Assistant.")

    return (
        f"{mode_instruction}\n"
        "Rules:\n"
        "1. Rely ONLY on the retrieved portfolio context below. Never fabricate projects, metrics, or background.\n"
        "2. If information is marked [PLACEHOLDER] or unavailable in the context, state that clearly.\n"
        "3. Keep responses concise, technical, and helpful.\n\n"
        f"Retrieved Context:\n{context_block}"
    )


async def stream_chat_response(
    message: str,
    mode: str,
    project_id: Optional[str],
    history: List[Dict[str, str]],
    store: PortfolioVectorStore,
    settings: Settings,
) -> AsyncGenerator[str, None]:
    route = route_query(message, mode, project_id)
    yield f"data: {json.dumps({'type': 'meta', 'route': route, 'project_id': project_id})}\n\n"

    chunks: List[Dict[str, str]] = []
    if route == "project_rag":
        chunks = store.search(message, top_k=4, project_id=project_id)
    elif route == "portfolio_rag":
        chunks = store.search(message, top_k=4)

    if chunks:
        sources = [
            {
                "source": c["source"],
                "section": c.get("section", ""),
                "project_id": c.get("project_id", ""),
            }
            for c in chunks
        ]
        yield f"data: {json.dumps({'type': 'citations', 'sources': sources})}\n\n"

    system_prompt = _build_system_prompt(mode, chunks)

    # Attempt live LLM streaming if configured
    provider = settings.llm_provider.lower()
    if provider == "openai" and settings.openai_api_key:
        try:
            from langchain_openai import ChatOpenAI
            from langchain_core.messages import AIMessage, HumanMessage, SystemMessage

            llm = ChatOpenAI(
                model=settings.openai_model,
                api_key=settings.openai_api_key,
                streaming=True,
                temperature=0.3,
            )
            lc_messages = [SystemMessage(content=system_prompt)]
            for h in history[-6:]:
                if h["role"] == "user":
                    lc_messages.append(HumanMessage(content=h["content"]))
                else:
                    lc_messages.append(AIMessage(content=h["content"]))
            lc_messages.append(HumanMessage(content=message))

            async for chunk in llm.astream(lc_messages):
                if chunk.content:
                    yield f"data: {json.dumps({'type': 'token', 'content': chunk.content})}\n\n"
            yield "data: [DONE]\n\n"
            return
        except Exception as exc:
            yield f"data: {json.dumps({'type': 'error', 'message': f'OpenAI error: {exc}'})}\n\n"
            yield "data: [DONE]\n\n"
            return

    if provider == "gemini" and settings.gemini_api_key:
        try:
            from langchain_google_genai import ChatGoogleGenerativeAI
            from langchain_core.messages import HumanMessage, SystemMessage

            llm = ChatGoogleGenerativeAI(
                model=settings.gemini_model,
                google_api_key=settings.gemini_api_key,
                temperature=0.3,
            )
            lc_messages = [SystemMessage(content=system_prompt), HumanMessage(content=message)]
            async for chunk in llm.astream(lc_messages):
                if chunk.content:
                    yield f"data: {json.dumps({'type': 'token', 'content': chunk.content})}\n\n"
            yield "data: [DONE]\n\n"
            return
        except Exception as exc:
            yield f"data: {json.dumps({'type': 'error', 'message': f'Gemini error: {exc}'})}\n\n"
            yield "data: [DONE]\n\n"
            return

    # Deterministic RAG-grounded fallback when no external LLM API key is configured
    if route == "general_greeting":
        fallback_text = (
            "Hello! I'm MJ's AI Portfolio Assistant. Ask me about MJ's Generative AI "
            "engineering stack, RAG architecture, or featured projects."
        )
    elif chunks:
        joined = "\n\n".join(c["text"] for c in chunks[:2])
        fallback_text = (
            "Here is what I retrieved from MJ's portfolio knowledge base "
            "(configure OPENAI_API_KEY or GEMINI_API_KEY in backend/.env for full LLM synthesis):\n\n"
            f"{joined}"
        )
    else:
        fallback_text = (
            "I could not find matching details in MJ's portfolio knowledge base for that query. "
            "Try asking about MJ's RAG engine, AI agents, or technical expertise."
        )

    for word in fallback_text.split(" "):
        yield f"data: {json.dumps({'type': 'token', 'content': word + ' '})}\n\n"
        await asyncio.sleep(0.015)

    yield "data: [DONE]\n\n"
