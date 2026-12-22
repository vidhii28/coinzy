"""A payment from one group member to another to settle a balance."""

from __future__ import annotations

from datetime import datetime, timezone

from sqlalchemy import CheckConstraint, DateTime, ForeignKey, Integer, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Settlement(Base):
    __tablename__ = "settlements"
    __table_args__ = (CheckConstraint("amount_minor > 0", name="ck_settlements_amount_minor_positive"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    group_id: Mapped[int] = mapped_column(ForeignKey("groups.id"))
    from_user: Mapped[int] = mapped_column(ForeignKey("users.id"))
    to_user: Mapped[int] = mapped_column(ForeignKey("users.id"))
    amount_minor: Mapped[int] = mapped_column(Integer)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), server_default=func.now())

    # These links identify the group and both people involved in the payment.
    group: Mapped[Group] = relationship(back_populates="settlements")
    sender: Mapped[User] = relationship(back_populates="settlements_sent", foreign_keys=[from_user])
    receiver: Mapped[User] = relationship(back_populates="settlements_received", foreign_keys=[to_user])
