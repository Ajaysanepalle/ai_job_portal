from fastapi import APIRouter, UploadFile, Depends
from sqlalchemy.orm import Session
from ..db import SessionLocal
from ..utils.parser import extract
from ..ai.resume_analyzer import match_score
from .. import models

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/upload")
def upload(file: UploadFile, db: Session = Depends(get_db)):
    text = extract(file)
    jobs = db.query(models.Job).all()

    best = None
    score = 0

    for j in jobs:
        s = match_score(text, j.description)
        if s > score:
            score = s
            best = j

    return {
        "score": score,
        "job": best.title if best else None
    }