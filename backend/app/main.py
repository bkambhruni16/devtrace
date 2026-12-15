
from fastapi import FastAPI

from app.routers import health, sessions
from app.database.connection import Base, engine
from app.models.development_session import DevelopmentSession

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="DevTrace API",
    description="AI-powered Developer Intelligence and Workflow Tracker",
    version="1.0.0"
)

app.include_router(health.router)
app.include_router(sessions.router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to DevTrace API",
        "status": "running"
    }
