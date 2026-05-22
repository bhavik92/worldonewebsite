from fastapi import APIRouter, HTTPException, Request
from typing import List
from models import (
    ContactSubmission,
    ContactSubmissionCreate,
    ContactSubmissionUpdate,
    BrochureDownload,
    BrochureDownloadCreate
)
from motor.motor_asyncio import AsyncIOMotorClient
import os

router = APIRouter()

# Get database from environment
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'worldone')]


@router.post("/contact", response_model=ContactSubmission)
async def create_contact_submission(contact: ContactSubmissionCreate):
    """
    Submit a contact form inquiry
    """
    try:
        contact_obj = ContactSubmission(**contact.dict())
        result = await db.contact_submissions.insert_one(contact_obj.dict())
        
        if result.inserted_id:
            return contact_obj
        else:
            raise HTTPException(status_code=500, detail="Failed to save contact submission")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving contact: {str(e)}")


@router.get("/contact", response_model=List[ContactSubmission])
async def get_contact_submissions(status: str = None, limit: int = 100):
    """
    Get all contact submissions (admin endpoint)
    Can filter by status: new, contacted, resolved
    """
    try:
        query = {}
        if status:
            query["status"] = status
        
        submissions = await db.contact_submissions.find(query).sort("submitted_at", -1).limit(limit).to_list(limit)
        return [ContactSubmission(**submission) for submission in submissions]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching contacts: {str(e)}")


@router.get("/contact/{contact_id}", response_model=ContactSubmission)
async def get_contact_submission(contact_id: str):
    """
    Get a specific contact submission by ID
    """
    try:
        submission = await db.contact_submissions.find_one({"id": contact_id})
        if not submission:
            raise HTTPException(status_code=404, detail="Contact submission not found")
        return ContactSubmission(**submission)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching contact: {str(e)}")


@router.patch("/contact/{contact_id}", response_model=ContactSubmission)
async def update_contact_submission(contact_id: str, update: ContactSubmissionUpdate):
    """
    Update contact submission status
    """
    try:
        update_data = {k: v for k, v in update.dict().items() if v is not None}
        
        if not update_data:
            raise HTTPException(status_code=400, detail="No fields to update")
        
        result = await db.contact_submissions.update_one(
            {"id": contact_id},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact submission not found")
        
        updated_submission = await db.contact_submissions.find_one({"id": contact_id})
        return ContactSubmission(**updated_submission)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating contact: {str(e)}")


@router.post("/brochure/download", response_model=BrochureDownload)
async def track_brochure_download(download: BrochureDownloadCreate, request: Request):
    """
    Track a brochure download
    """
    try:
        # Add user info from request
        user_info = download.user_info or {}
        user_info.update({
            "ip": request.client.host if request.client else None,
            "user_agent": request.headers.get("user-agent")
        })
        
        download_obj = BrochureDownload(
            brochure_id=download.brochure_id,
            brochure_title=download.brochure_title,
            user_info=user_info
        )
        
        result = await db.brochure_downloads.insert_one(download_obj.dict())
        
        if result.inserted_id:
            return download_obj
        else:
            raise HTTPException(status_code=500, detail="Failed to track download")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error tracking download: {str(e)}")


@router.get("/brochure/downloads", response_model=List[BrochureDownload])
async def get_brochure_downloads(brochure_id: int = None, limit: int = 100):
    """
    Get brochure download statistics
    Can filter by brochure_id
    """
    try:
        query = {}
        if brochure_id:
            query["brochure_id"] = brochure_id
        
        downloads = await db.brochure_downloads.find(query).sort("downloaded_at", -1).limit(limit).to_list(limit)
        return [BrochureDownload(**download) for download in downloads]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching downloads: {str(e)}")


@router.get("/brochure/stats")
async def get_brochure_stats():
    """
    Get brochure download statistics summary
    """
    try:
        pipeline = [
            {
                "$group": {
                    "_id": "$brochure_id",
                    "brochure_title": {"$first": "$brochure_title"},
                    "total_downloads": {"$sum": 1}
                }
            },
            {
                "$sort": {"total_downloads": -1}
            }
        ]
        
        stats = await db.brochure_downloads.aggregate(pipeline).to_list(100)
        
        return {
            "total_downloads": sum(stat["total_downloads"] for stat in stats),
            "by_brochure": stats
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching stats: {str(e)}")
