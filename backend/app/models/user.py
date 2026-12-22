"""User accounts and relationships to groups and expenses."""

from __future__ import annotations

from datetime import datetime, timezone

from sqlalchemy import DateTime, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(320), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), server_default=func.now())

    # These links let a user reach the groups they joined and created.
    memberships: Mapped[list[GroupMember]] = relationship(back_populates="user")
    created_groups: Mapped[list[Group]] = relationship(back_populates="created_by_user", foreign_keys="Group.created_by")
    categories: Mapped[list[Category]] = relationship(back_populates="owner")
    # These links make it easy to find expenses paid or split for this user.
    paid_expenses: Mapped[list[Expense]] = relationship(back_populates="payer", foreign_keys="Expense.paid_by")
    expense_splits: Mapped[list[ExpenseSplit]] = relationship(back_populates="user")
    settlements_sent: Mapped[list[Settlement]] = relationship(back_populates="sender", foreign_keys="Settlement.from_user")
    settlements_received: Mapped[list[Settlement]] = relationship(back_populates="receiver", foreign_keys="Settlement.to_user")
