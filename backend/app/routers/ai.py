from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.services.ai_service import generate_session_insights

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

@router.post("/insights/{session_id}")
def get_ai_insights(
    session_id: int,
    db: Session = Depends(get_db)
):
    try:
        return generate_session_insights(db, session_id)

    except ValueError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e)
        )