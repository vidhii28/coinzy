"""Pydantic schemas validate API data without exposing database models."""

from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator


# Schemas are separate from SQLAlchemy models so API validation and response
# shape can change without changing how rows are stored in the database.
class ExpenseCreate(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    amount_minor: int = Field(gt=0, le=100_000_000_000)
    category_id: int | None = None
    expense_date: date = Field(default_factory=date.today)
    note: str | None = Field(default=None, max_length=300)

    model_config = ConfigDict(str_strip_whitespace=True)


class ExpenseUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=100)
    amount_minor: int | None = Field(default=None, gt=0, le=100_000_000_000)
    category_id: int | None = None
    expense_date: date | None = None
    note: str | None = Field(default=None, max_length=300)

    model_config = ConfigDict(str_strip_whitespace=True)

    @field_validator("title", "amount_minor", "expense_date", mode="before")
    @classmethod
    def reject_null_for_required_values(cls, value):
        # These database columns cannot be cleared with PATCH; omit them instead.
        if value is None:
            raise ValueError("This field cannot be null.")
        return value


class ExpenseOut(BaseModel):
    id: int
    title: str
    amount_minor: int
    currency: str
    category_id: int | None
    expense_date: date
    note: str | None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
