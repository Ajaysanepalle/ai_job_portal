from fastapi import FastAPI
from .db import Base, engine
from .routes import auth, jobs, resume

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.include_router(auth.router, prefix="/auth")
app.include_router(jobs.router, prefix="/jobs")
app.include_router(resume.router, prefix="/resume")