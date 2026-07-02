from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User
from app.models.employee import Employee
from app.schemas.user import UserCreateByAdmin
from app.core.security import (
    hash_password,
    verify_password
)


def create_user_by_admin(user: UserCreateByAdmin, db: Session):
    employee = db.query(Employee).filter(
        Employee.id == user.employee_id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    existing = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_user = User(
        employee_id=user.employee_id,
        username=user.username,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user
# ---------------- GET USERS ---------------- #

def get_users(db: Session):
    return db.query(User).all()


# ---------------- UPDATE USER ---------------- #

def update_user(user_id: int, user_data, db: Session):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    update_data = user_data.model_dump(exclude_unset=True)

    if "password" in update_data:
        update_data["password"] = hash_password(update_data["password"])

    for key, value in update_data.items():
        setattr(user, key, value)

    db.commit()
    db.refresh(user)

    return user


# ---------------- DELETE USER ---------------- #

def delete_user(user_id: int, db: Session):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    db.delete(user)
    db.commit()

    return {
        "message": "User deleted successfully"
    }
# ---------------- RESET PASSWORD ---------------- #

def reset_password(
    current_user,
    password_data,
    db: Session
):
    user = db.query(User).filter(
        User.id == current_user.id
    ).first()

    if not verify_password(
        password_data.current_password,
        user.password
    ):
        raise HTTPException(
            status_code=400,
            detail="Current password is incorrect"
        )

    user.password = hash_password(
        password_data.new_password
    )

    db.commit()

    return {
        "message": "Password updated successfully"
    }