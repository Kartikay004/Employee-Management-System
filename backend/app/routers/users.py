from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.auth.dependencies import get_current_user

from app.database.database import SessionLocal

from app.schemas.user import (
    UserCreateByAdmin,
    UserUpdate,
    ResetPassword,
)

from app.services.user_service import (
    create_user_by_admin,
    get_users,
    update_user,
    delete_user,
    reset_password,
)

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# CREATE
@router.post("/")
def create_user(
    user: UserCreateByAdmin,
    db: Session = Depends(get_db)
):
    return create_user_by_admin(user, db)


# READ
@router.get("/")
def fetch_users(
    db: Session = Depends(get_db)
):
    return get_users(db)

@router.put("/reset-password")
def change_password(
    password_data: ResetPassword,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return reset_password(
        current_user,
        password_data,
        db
    )
# UPDATE
@router.put("/{user_id}")
def edit_user(
    user_id: int,
    user: UserUpdate,
    db: Session = Depends(get_db)
):
    return update_user(
        user_id,
        user,
        db
    )


# DELETE
@router.delete("/{user_id}")
def remove_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    return delete_user(
        user_id,
        db
    )
# ---------------- RESET PASSWORD ---------------- #

