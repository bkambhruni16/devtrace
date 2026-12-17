
from fastapi import FastAPI
from app.routers import ai

from app.routers import health, sessions
from app.database.connection import Base, engine
from app.models.development_session import DevelopmentSession
from fastapi.middleware.cors import CORSMiddleware

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="DevTrace API",
    description="AI-powered Developer Intelligence and Workflow Tracker",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(sessions.router)
app.include_router(ai.router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to DevTrace API",
        "status": "running"
    }
