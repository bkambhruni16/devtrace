from sqlalchemy.orm import Session
from app.ai.mock_ai import generate_insights

from app.models.development_session import DevelopmentSession

def get_session_for_ai(db: Session, session_id: int):
    session = (
        db.query(DevelopmentSession)
        .filter(DevelopmentSession.id == session_id)
        .first()
    )

    if session is None:
        raise ValueError("Development session not found")

    return session

def prepare_session_data(session: DevelopmentSession):
    return {
        "title": session.title,
        "description": session.description,
        "status": session.status
    }

def generate_session_insights(db: Session, session_id: int):
    session = get_session_for_ai(db, session_id)

    session_data = prepare_session_data(session)

    insights = generate_insights(session_data)

    return insights