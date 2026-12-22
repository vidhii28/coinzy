"""One person's share of a group expense."""

from __future__ import annotations

from sqlalchemy import CheckConstraint, ForeignKey, Integer, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class ExpenseSplit(Base):
    __tablename__ = "expense_splits"
    __table_args__ = (
        UniqueConstraint("expense_id", "user_id", name="uq_expense_splits_expense_user"),
        CheckConstraint("share_minor > 0", name="ck_expense_splits_share_minor_positive"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    expense_id: Mapped[int] = mapped_column(ForeignKey("expenses.id", ondelete="CASCADE"))
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    share_minor: Mapped[int] = mapped_column(Integer)

    # A split belongs to one expense and one user.
    expense: Mapped[Expense] = relationship(back_populates="splits")
    user: Mapped[User] = relationship(back_populates="expense_splits")
