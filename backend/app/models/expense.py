"""An individual personal or group expense, stored in integer paise."""

from __future__ import annotations

from datetime import date, datetime, timezone

from sqlalchemy import CheckConstraint, Date, DateTime, ForeignKey, Index, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Expense(Base):
    __tablename__ = "expenses"
    __table_args__ = (
        CheckConstraint("amount_minor > 0", name="ck_expenses_amount_minor_positive"),
        Index("ix_expenses_paid_by", "paid_by"),
        Index("ix_expenses_group_id", "group_id"),
        Index("ix_expenses_expense_date", "expense_date"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(160))
    amount_minor: Mapped[int] = mapped_column(Integer)
    currency: Mapped[str] = mapped_column(String(3), default="INR", server_default="INR")
    paid_by: Mapped[int] = mapped_column(ForeignKey("users.id"))
    group_id: Mapped[int | None] = mapped_column(ForeignKey("groups.id"), nullable=True)
    category_id: Mapped[int | None] = mapped_column(ForeignKey("categories.id"), nullable=True)
    expense_date: Mapped[date] = mapped_column(Date, default=date.today)
    note: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), server_default=func.now())

    # These links provide convenient access to the payer, group, category, and splits.
    payer: Mapped[User] = relationship(back_populates="paid_expenses", foreign_keys=[paid_by])
    group: Mapped[Group | None] = relationship(back_populates="expenses")
    category: Mapped[Category | None] = relationship(back_populates="expenses")
    splits: Mapped[list[ExpenseSplit]] = relationship(back_populates="expense", cascade="all, delete-orphan")
