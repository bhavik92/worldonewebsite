from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
import uuid


class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    subject: str
    message: str
    submitted_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"  # new, contacted, resolved
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "John Doe",
                "email": "john@example.com",
                "company": "Tech Corp",
                "phone": "+1 234 567 8900",
                "subject": "Inquiry about AI Data Centre",
                "message": "I would like to learn more about your AI Data Centre solutions."
            }
        }


class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    subject: str
    message: str


class BrochureDownload(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    brochure_id: int
    brochure_title: str
    downloaded_at: datetime = Field(default_factory=datetime.utcnow)
    user_info: Optional[dict] = None  # Can store IP, user agent, etc.
    
    class Config:
        json_schema_extra = {
            "example": {
                "brochure_id": 1,
                "brochure_title": "AI Data Centre - Astra Cyber City"
            }
        }


class BrochureDownloadCreate(BaseModel):
    brochure_id: int
    brochure_title: str
    user_info: Optional[dict] = None


class ContactSubmissionUpdate(BaseModel):
    status: Optional[str] = None
