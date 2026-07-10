from pydantic import BaseModel


class ComplaintRequest(BaseModel):
    complaint: str


class ComplaintResponse(BaseModel):
    category: str
    subcategory: str
    priority: str
    reason: str
    suggested_response: str
    confidence: str
    