# MJ Portfolio Projects Documentation

## Project: proj-rag-knowledge-engine
Title: [Placeholder Project 1] Enterprise RAG Knowledge Assistant
Category: RAG Applications
Problem: [PLACEHOLDER — Replace with real problem statement]
Solution: Documents are ingested through PDF/Markdown extractors, cleaned, and split into overlapping semantic chunks. Embeddings are indexed in ChromaDB/Qdrant with source and project_id metadata. At query time, top-k similarity search retrieves relevant chunks and constrains the LLM to generate context-grounded answers with explicit source attribution.
Stack: Python, FastAPI, LangChain, ChromaDB, React, TypeScript

## Project: proj-agentic-workflow
Title: [Placeholder Project 2] Multi-Step AI Agent Orchestrator
Category: AI Agents
Problem: [PLACEHOLDER — Replace with real problem statement]
Solution: A stateful LangGraph-style workflow routes incoming requests through intent classification, deterministic tool selection, Pydantic-validated tool execution, and result verification before streaming the final answer.
Stack: LangGraph, Python, FastAPI, React, Tailwind CSS

## Project: proj-doc-intelligence
Title: [Placeholder Project 3] Document Intelligence & QA System
Category: Document Intelligence
Problem: [PLACEHOLDER — Replace with real problem statement]
Solution: Uploaded documents pass strict MIME type and file-size validation, followed by text extraction, boilerplate cleaning, chunk indexing, and context-windowed Q&A with source citations.
Stack: Python, FastAPI, pypdf, Vector Search, React
