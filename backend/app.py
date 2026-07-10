
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from models import ComplaintRequest
from rag_pipeline import run_rag

from database.db import get_db
from database.crud import save_complaint
from auth.router import router as auth_router

from auth.dependencies import get_current_user

app = FastAPI()

app.include_router(auth_router)

@app.get("/")
def home():
    return {
        "message": "Customer Complaint Classification API is Running 🚀"
    }


@app.post("/classify")
def classify(
    request: ComplaintRequest,
    db: Session = Depends(get_db),
     user=Depends(get_current_user)
):

    result = run_rag(request.complaint)

    save_complaint(
        db,
        result,
        request.complaint
    )

    return result