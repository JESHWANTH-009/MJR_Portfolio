from typing import List, Literal, Optional
from pydantic import BaseModel, EmailStr, Field


class HistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=4000)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    session_id: str = Field(..., min_length=1, max_length=128)
    mode: Literal["explore", "project", "ask"] = "ask"
    project_id: Optional[str] = Field(default=None, max_length=128)
    history: List[HistoryMessage] = Field(default_factory=list, max_length=12)


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(default="Portfolio Inquiry", max_length=200)
    inquiry_type: Literal["recruiting", "freelance", "collaboration", "general"] = "general"
    message: str = Field(..., min_length=10, max_length=4000)


class PromptLabRequest(BaseModel):
    system_prompt: str = Field(..., min_length=1, max_length=2000)
    user_prompt: str = Field(..., min_length=1, max_length=2000)
    temperature: float = Field(default=0.3, ge=0.0, le=1.0)


class DocLabQARequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=1000)
    document_text: str = Field(..., min_length=10, max_length=25000)
