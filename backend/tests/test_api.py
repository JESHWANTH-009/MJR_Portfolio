from fastapi.testclient import TestClient
from app.main import app


def test_health_endpoint():
    with TestClient(app) as client:
        res = client.get("/api/health")
        assert res.status_code == 200
        body = res.json()
        assert body["status"] == "ok"
        assert body["indexed_chunks"] > 0


def test_chat_streaming_with_citations():
    with TestClient(app) as client:
        res = client.post(
            "/api/chat",
            json={
                "message": "Explain the RAG architecture in MJ's project",
                "session_id": "test-session-1",
                "mode": "project",
                "project_id": "proj-rag-knowledge-engine",
            },
        )
        assert res.status_code == 200
        assert "citations" in res.text
        assert "projects.md" in res.text


def test_contact_validation_and_submission():
    with TestClient(app) as client:
        bad = client.post(
            "/api/contact",
            json={
                "name": "A",
                "email": "not-an-email",
                "message": "short",
            },
        )
        assert bad.status_code == 422

        good = client.post(
            "/api/contact",
            json={
                "name": "Recruiter Test",
                "email": "recruiter@example.com",
                "subject": "AI Engineer Role",
                "inquiry_type": "recruiting",
                "message": "We would love to discuss a Generative AI Engineer position.",
            },
        )
        assert good.status_code == 200
        assert good.json()["status"] == "received"


def test_upload_validation_rejects_invalid_extension():
    with TestClient(app) as client:
        res = client.post(
            "/api/rag/ingest",
            files={"file": ("malware.exe", b"binary-content", "application/octet-stream")},
        )
        assert res.status_code == 400
