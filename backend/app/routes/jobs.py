from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..db import SessionLocal
from .. import models
from ..deps import admin_only

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/")
def create(data: dict, db: Session = Depends(get_db), user=Depends(admin_only)):
    job = models.Job(**data)
    db.add(job)
    db.commit()
    return {"msg": "created"}

@router.get("/")
def get(db: Session = Depends(get_db)):
    return db.query(models.Job).all()

@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db), user=Depends(admin_only)):
    job = db.query(models.Job).get(id)
    db.delete(job)
    db.commit()
    return {"msg": "deleted"}