from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.development_session import DevelopmentSession
from app.schemas.session import SessionCreate, SessionResponse

router = APIRouter(prefix="/sessions", tags=["Sessions"])


@router.post("/", response_model=SessionResponse)
def create_session(session: SessionCreate, db: Session = Depends(get_db)):
    new_session = DevelopmentSession(
        title=session.title,
        description=session.description,
        status=session.status
    )

    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    return new_session


@router.get("/", response_model=list[SessionResponse])
def get_sessions(db: Session = Depends(get_db)):
    return db.query(DevelopmentSession).all()


@router.put("/{session_id}", response_model=SessionResponse)
def update_session(
    session_id: int,
    updated_data: SessionCreate,
    db: Session = Depends(get_db)
):
    session = db.query(DevelopmentSession).filter(
        DevelopmentSession.id == session_id
    ).first()

    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    session.title = updated_data.title
    session.description = updated_data.description
    session.status = updated_data.status

    db.commit()
    db.refresh(session)

    return session
@router.delete("/{session_id}")
def delete_session(
    session_id: int,
    db: Session = Depends(get_db)
):
    session = db.query(DevelopmentSession).filter(
        DevelopmentSession.id == session_id
    ).first()

    if not session:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )

    db.delete(session)
    db.commit()

    return {
        "message": "Development session deleted successfully",
        "session_id": session_id
    }