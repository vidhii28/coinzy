"""Insert the shared default categories once; safe to run repeatedly."""

import sys
from pathlib import Path

# Add backend/ to Python's import path when this file is run directly.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sqlalchemy import select

from app.database import SessionLocal
from app.models import Category


DEFAULT_CATEGORIES = [
    ("Food", "🍽️"),
    ("Transport", "🚗"),
    ("Groceries", "🛒"),
    ("Shopping", "🛍️"),
    ("Bills", "🧾"),
    ("Entertainment", "🎬"),
    ("Health", "🏥"),
    ("Travel", "✈️"),
    ("Other", "📦"),
]


def seed_categories() -> None:
    """Add a category only when a shared category with that name is missing."""
    with SessionLocal() as db:
        added = 0
        for name, emoji in DEFAULT_CATEGORIES:
            existing = db.scalar(
                select(Category).where(Category.name == name, Category.user_id.is_(None))
            )
            if existing is None:
                db.add(Category(name=name, emoji=emoji, user_id=None))
                added += 1

        db.commit()
        print(f"Seeded {added} default categories.")


if __name__ == "__main__":
    seed_categories()
