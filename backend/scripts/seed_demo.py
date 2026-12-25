"""Create a demo account and a few expenses; safe to run more than once."""

import sys
from datetime import date, timedelta
from pathlib import Path

# Add backend/ to Python's import path when this file is run directly.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sqlalchemy import select

from app.database import SessionLocal
from app.models import Category, Expense, User


DEMO_EMAIL = "demo@coinzy.app"
DEMO_EXPENSES = [
    ("Lunch with friends", "Food", 24000, date.today(), "Split 3 ways, your share"),
    ("Auto to campus", "Transport", 8000, date.today() - timedelta(days=1), None),
    ("Coffee", "Food", 2000, date.today(), None),
]


def seed_demo() -> None:
    """Create only records that are missing for the demo account."""
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == DEMO_EMAIL))
        if user is None:
            user = User(name="Demo", email=DEMO_EMAIL, password_hash="not-a-real-hash")
            db.add(user)
            db.commit()
            db.refresh(user)

        added = 0
        for title, category_name, amount_minor, expense_date, note in DEMO_EXPENSES:
            existing = db.scalar(
                select(Expense.id).where(
                    Expense.paid_by == user.id,
                    Expense.group_id.is_(None),
                    Expense.title == title,
                )
            )
            if existing is not None:
                continue

            category_id = db.scalar(
                select(Category.id).where(
                    Category.name == category_name,
                    Category.user_id.is_(None),
                )
            )
            db.add(
                Expense(
                    title=title,
                    amount_minor=amount_minor,
                    category_id=category_id,
                    paid_by=user.id,
                    group_id=None,
                    expense_date=expense_date,
                    note=note,
                )
            )
            added += 1

        db.commit()
        print(f"Demo user is ready; added {added} demo expenses.")


if __name__ == "__main__":
    seed_demo()
