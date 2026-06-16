from jose import jwt
import os
from datetime import datetime, timedelta

SECRET = os.getenv("SECRET_KEY")

def create_token(data):
    payload = data.copy()
    payload["exp"] = datetime.utcnow() + timedelta(hours=1)
    return jwt.encode(payload, SECRET, algorithm="HS256")