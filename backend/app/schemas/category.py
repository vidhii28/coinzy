"""Public category fields returned by the API."""

from pydantic import BaseModel, ConfigDict


class CategoryOut(BaseModel):
    id: int
    name: str
    emoji: str

    # Schemas keep API input/output rules separate from database table rules.
    model_config = ConfigDict(from_attributes=True)
