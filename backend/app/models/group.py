"""A group used to share expenses with other people."""

from __future__ import annotations

from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Group(Base):
    __tablename__ = "groups"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    created_by: Mapped[int] = mapped_column(ForeignKey("users.id"))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), server_default=func.now())

    # Relationships connect the group to its creator, members, expenses, and settlements.
    created_by_user: Mapped[User] = relationship(back_populates="created_groups", foreign_keys=[created_by])
    members: Mapped[list[GroupMember]] = relationship(back_populates="group", cascade="all, delete-orphan")
    expenses: Mapped[list[Expense]] = relationship(back_populates="group")
    settlements: Mapped[list[Settlement]] = relationship(back_populates="group")
