"""HTTP routes for listing categories available to the current user."""

from fastapi import APIRouter, Depends
from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.dependencies import get_current_user
from app.database import get_db
from app.models import Category, User
from app.schemas.category import CategoryOut

router = APIRouter(prefix="/categories", tags=["categories"])


@router.get("", response_model=list[CategoryOut])
def get_categories(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
) -> list[Category]:
    """Return shared defaults and categories owned by the demo user."""
    statement = (
        select(Category)
        .where(or_(Category.user_id.is_(None), Category.user_id == user.id))
        .order_by(Category.name.asc(), Category.id.asc())
    )
    return list(db.scalars(statement).all())
