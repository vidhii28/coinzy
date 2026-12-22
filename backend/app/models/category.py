"""Expense categories, either shared defaults or owned by one user."""

from __future__ import annotations

from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Category(Base):
    __tablename__ = "categories"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(80), index=True)
    emoji: Mapped[str] = mapped_column(String(16))
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)

    # These links connect a personal category to its owner and all expenses using it.
    owner: Mapped[User | None] = relationship(back_populates="categories")
    expenses: Mapped[list[Expense]] = relationship(back_populates="category")
