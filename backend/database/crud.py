from sqlalchemy.orm import Session
from database.models import Complaint


def save_complaint(db: Session, result: dict, complaint_text: str):

    complaint = Complaint(
        complaint=complaint_text,
        category=result["category"],
        subcategory=result["subcategory"],
        priority=result["priority"],
        confidence=result["confidence"],
        reason=result["reason"],
        suggested_response=result["suggested_response"]
    )

    db.add(complaint)
    db.commit()
    db.refresh(complaint)

    return complaint