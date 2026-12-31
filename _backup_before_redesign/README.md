# MJ — Generative AI Engineer Portfolio & Interactive Digital Twin

A full-stack Generative AI portfolio featuring an interactive 3D Digital Twin (React Three Fiber + GLB avatar), a unified FastAPI + RAG knowledge engine, a streaming AI Portfolio Chatbot, and an interactive AI Lab.

## Architecture

- **Frontend (`frontend/`)**: React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Three.js / React Three Fiber / Drei.
- **Backend (`backend/`)**: Python, FastAPI, Pydantic, SlowAPI rate limiting, ChromaDB + lexical fallback vector store, LangChain LLM streaming, PDF/Markdown ingestion pipeline.
- **Shared Intelligence**: Both the 3D Digital Twin and Floating Chatbot use `POST /api/chat` (SSE) backed by the same RAG knowledge base (`backend/knowledge_base/`).

---

## Local Setup

### 1. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:5173`.

### 2. Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
API docs available at `http://localhost:8000/docs`.

### 3. Run Backend Tests
```bash
cd backend
pytest
```

---

## Customizing MJ's Content (Section 11)

1. Update `frontend/src/data/portfolioData.ts` with MJ's authentic summary, skills, projects, experience, education, certifications, email, LinkedIn, GitHub, and resume PDF (`frontend/public/`).
2. Update `backend/knowledge_base/mj_profile.md` and `backend/knowledge_base/projects.md` (or ingest PDFs via `POST /api/rag/ingest`) so the Digital Twin and Chatbot cite authentic details.
3. Replace `frontend/public/models/digital-twin-sample.glb` with MJ's custom GLB/GLTF avatar when available.

---

## Deployment

- **Frontend (Vercel / Netlify)**:
  - Root directory: `frontend`
  - Build command: `npm run build`
  - Output directory: `dist`
  - Environment variable: `VITE_API_BASE_URL=https://your-backend-url.onrender.com`
- **Backend (Render / Railway)**:
  - Root directory: `backend`
  - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
  - Persistent disk: Mount to `CHROMA_PERSIST_DIR` (`/var/data/chroma_db`) for persistent vector storage.
  - Set `OPENAI_API_KEY` or `GEMINI_API_KEY`, `LLM_PROVIDER`, and `CORS_ORIGINS=https://your-frontend.vercel.app`.
