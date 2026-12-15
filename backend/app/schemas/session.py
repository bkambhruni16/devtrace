from pydantic import BaseModel, Field, ConfigDict
from typing import Literal
from datetime import datetime


class SessionCreate(BaseModel):
    title: str = Field(min_length=3, max_length=100)
    description: str | None = None
    status: Literal["in_progress", "completed", "paused"] = "in_progress"


class SessionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str | None
    status: str
    created_at: datetime