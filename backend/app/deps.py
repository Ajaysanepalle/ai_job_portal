from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer
from jose import jwt
import os

SECRET = os.getenv("SECRET_KEY")
security = HTTPBearer()

def get_user(token=Depends(security)):
    try:
        return jwt.decode(token.credentials, SECRET, algorithms=["HS256"])
    except:
        raise HTTPException(401, "Invalid token")

def admin_only(user=Depends(get_user)):
    if user.get("role") != "admin":
        raise HTTPException(403, "Admin only")
    return user