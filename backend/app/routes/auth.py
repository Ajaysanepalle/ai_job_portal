from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from ..db import SessionLocal
from .. import models
from ..core.security import create_token

pwd = CryptContext(schemes=["bcrypt"])
router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register")
def register(data: dict, db: Session = Depends(get_db)):
    user = models.User(
        email=data["email"],
        password=pwd.hash(data["password"])
    )
    db.add(user)
    db.commit()
    return {"msg": "Pending approval"}

@router.post("/login")
def login(data: dict, db: Session = Depends(get_db)):
    u = db.query(models.User).filter_by(email=data["email"]).first()

    if not u or not pwd.verify(data["password"], u.password):
        return {"error": "Invalid credentials"}

    if u.status != "approved":
        return {"error": "Waiting for approval"}

    return {
        "token": create_token({"id": u.id, "role": u.role}),
        "role": u.role
    }