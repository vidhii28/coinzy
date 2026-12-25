"""Database work for personal expenses; this module does not know about HTTP."""

from datetime import date

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models import Category, Expense, User
from app.schemas.expense import ExpenseCreate, ExpenseUpdate


class InvalidCategoryError(ValueError):
    """The category is missing or belongs to another user."""


class ExpenseNotFoundError(LookupError):
    """No personal expense owned by this user matches the requested ID."""


def _check_category(db: Session, user: User, category_id: int | None) -> None:
    """Allow a shared default category or a category owned by this user."""
    if category_id is None:
        return

    category = db.scalar(
        select(Category).where(
            Category.id == category_id,
            or_(Category.user_id.is_(None), Category.user_id == user.id),
        )
    )
    if category is None:
        raise InvalidCategoryError("Category was not found or is not available to this user.")


def create_expense(db: Session, user: User, data: ExpenseCreate) -> Expense:
    """Create a personal expense paid by the current user."""
    _check_category(db, user, data.category_id)
    expense = Expense(
        title=data.title,
        amount_minor=data.amount_minor,
        category_id=data.category_id,
        expense_date=data.expense_date,
        note=data.note,
        paid_by=user.id,
        group_id=None,
    )
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return expense


def list_expenses(
    db: Session,
    user: User,
    date_from: date | None = None,
    date_to: date | None = None,
    limit: int = 200,
) -> list[Expense]:
    """List this user's personal expenses, newest dates first."""
    statement = select(Expense).where(Expense.paid_by == user.id, Expense.group_id.is_(None))
    if date_from is not None:
        statement = statement.where(Expense.expense_date >= date_from)
    if date_to is not None:
        statement = statement.where(Expense.expense_date <= date_to)
    statement = statement.order_by(Expense.expense_date.desc(), Expense.id.desc()).limit(limit)
    return list(db.scalars(statement).all())


def _get_owned_expense(db: Session, user: User, expense_id: int) -> Expense:
    """Look up an expense using ownership filters so other users stay hidden."""
    expense = db.scalar(
        select(Expense).where(
            Expense.id == expense_id,
            Expense.paid_by == user.id,
            Expense.group_id.is_(None),
        )
    )
    if expense is None:
        raise ExpenseNotFoundError("Expense not found.")
    return expense


def update_expense(db: Session, user: User, expense_id: int, data: ExpenseUpdate) -> Expense:
    """Update only a personal expense owned by this user."""
    expense = _get_owned_expense(db, user, expense_id)
    changes = data.model_dump(exclude_unset=True)
    if "category_id" in changes:
        _check_category(db, user, changes["category_id"])
    for field, value in changes.items():
        setattr(expense, field, value)
    db.commit()
    db.refresh(expense)
    return expense


def delete_expense(db: Session, user: User, expense_id: int) -> None:
    """Delete only a personal expense owned by this user."""
    expense = _get_owned_expense(db, user, expense_id)
    db.delete(expense)
    db.commit()
