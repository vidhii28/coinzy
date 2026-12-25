"""Shared FastAPI dependencies used by routes."""

from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User


def get_current_user(db: Session = Depends(get_db)) -> User:
    # TEMPORARY DEMO USER ONLY. This is replaced by real authentication in the
    # login step and must never ship like this. It gives API work a local user
    # until tokens and real account lookup are implemented.
    user = db.scalar(select(User).where(User.email == "demo@coinzy.app"))
    if user is None:
        user = User(name="Demo", email="demo@coinzy.app", password_hash="not-a-real-hash")
        db.add(user)
        db.commit()
        db.refresh(user)
    return user
