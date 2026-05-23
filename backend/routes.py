from fastapi import APIRouter, HTTPException, Request, BackgroundTasks
from typing import List, Optional
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from datetime import datetime, timezone
from motor.motor_asyncio import AsyncIOMotorClient
import os
import uuid

from notifications import send_sales_email, send_sales_whatsapp

router = APIRouter()

# Get database from environment (shared connection via server.py is preferred,
# but keeping a separate client here keeps the module self-contained)
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]


# ---------- Models ----------

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    subject: str
    message: str
    submitted_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"  # new, contacted, resolved


class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    subject: str
    message: str


class ContactSubmissionUpdate(BaseModel):
    status: Optional[str] = None


class BrochureDownload(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    brochure_id: int
    brochure_title: str
    downloaded_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    user_info: Optional[dict] = None


class BrochureDownloadCreate(BaseModel):
    brochure_id: int
    brochure_title: str
    user_info: Optional[dict] = None


# ---------- Helpers ----------

def _serialize_for_mongo(doc: dict) -> dict:
    """Convert datetime fields to ISO strings for MongoDB storage."""
    for key, value in list(doc.items()):
        if isinstance(value, datetime):
            doc[key] = value.isoformat()
    return doc


def _deserialize_from_mongo(doc: dict, datetime_fields: List[str]) -> dict:
    """Convert ISO strings back to datetime objects after fetching from MongoDB."""
    for field in datetime_fields:
        if field in doc and isinstance(doc[field], str):
            doc[field] = datetime.fromisoformat(doc[field])
    return doc


# ---------- Contact Endpoints ----------

@router.post("/contact", response_model=ContactSubmission)
async def create_contact_submission(contact: ContactSubmissionCreate, background_tasks: BackgroundTasks):
    """Submit a contact form inquiry. Triggers email + WhatsApp alerts in the background."""
    contact_obj = ContactSubmission(**contact.model_dump())
    doc = _serialize_for_mongo(contact_obj.model_dump())
    await db.contact_submissions.insert_one(doc)

    # Fire-and-forget notifications — failures are logged but never block the response
    notification_payload = contact_obj.model_dump()
    notification_payload["submitted_at"] = contact_obj.submitted_at.isoformat()
    background_tasks.add_task(send_sales_email, notification_payload)
    background_tasks.add_task(send_sales_whatsapp, notification_payload)

    return contact_obj


@router.get("/contact", response_model=List[ContactSubmission])
async def get_contact_submissions(status: Optional[str] = None, limit: int = 100):
    """Get all contact submissions (admin endpoint). Optional filter by status."""
    query = {"status": status} if status else {}
    submissions = await db.contact_submissions.find(query, {"_id": 0}).sort("submitted_at", -1).limit(limit).to_list(limit)
    return [_deserialize_from_mongo(sub, ["submitted_at"]) for sub in submissions]


@router.get("/contact/{contact_id}", response_model=ContactSubmission)
async def get_contact_submission(contact_id: str):
    """Get a specific contact submission by ID."""
    submission = await db.contact_submissions.find_one({"id": contact_id}, {"_id": 0})
    if not submission:
        raise HTTPException(status_code=404, detail="Contact submission not found")
    return _deserialize_from_mongo(submission, ["submitted_at"])


@router.patch("/contact/{contact_id}", response_model=ContactSubmission)
async def update_contact_submission(contact_id: str, update: ContactSubmissionUpdate):
    """Update contact submission status."""
    update_data = {k: v for k, v in update.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")

    result = await db.contact_submissions.update_one({"id": contact_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Contact submission not found")

    updated = await db.contact_submissions.find_one({"id": contact_id}, {"_id": 0})
    return _deserialize_from_mongo(updated, ["submitted_at"])


# ---------- Brochure Endpoints ----------

@router.post("/brochure/download", response_model=BrochureDownload)
async def track_brochure_download(download: BrochureDownloadCreate, request: Request):
    """Track a brochure download."""
    user_info = download.user_info or {}
    user_info.update({
        "ip": request.client.host if request.client else None,
        "user_agent": request.headers.get("user-agent"),
    })

    download_obj = BrochureDownload(
        brochure_id=download.brochure_id,
        brochure_title=download.brochure_title,
        user_info=user_info,
    )
    doc = _serialize_for_mongo(download_obj.model_dump())
    await db.brochure_downloads.insert_one(doc)
    return download_obj


@router.get("/brochure/downloads", response_model=List[BrochureDownload])
async def get_brochure_downloads(brochure_id: Optional[int] = None, limit: int = 100):
    """Get brochure download log. Optional filter by brochure_id."""
    query = {"brochure_id": brochure_id} if brochure_id is not None else {}
    downloads = await db.brochure_downloads.find(query, {"_id": 0}).sort("downloaded_at", -1).limit(limit).to_list(limit)
    return [_deserialize_from_mongo(d, ["downloaded_at"]) for d in downloads]


@router.get("/brochure/stats")
async def get_brochure_stats():
    """Get brochure download statistics summary."""
    pipeline = [
        {
            "$group": {
                "_id": "$brochure_id",
                "brochure_title": {"$first": "$brochure_title"},
                "total_downloads": {"$sum": 1},
            }
        },
        {"$sort": {"total_downloads": -1}},
    ]
    stats = await db.brochure_downloads.aggregate(pipeline).to_list(100)
    # Rename _id to brochure_id for clarity
    by_brochure = [
        {"brochure_id": s["_id"], "brochure_title": s["brochure_title"], "total_downloads": s["total_downloads"]}
        for s in stats
    ]
    return {
        "total_downloads": sum(s["total_downloads"] for s in by_brochure),
        "by_brochure": by_brochure,
    }
