from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate, UserLogin
from app.core.security import hash_password, verify_password
from app.auth.jwt_handler import create_access_token


def register_user(user: UserCreate, db: Session):

    # Check if an Admin already exists
    admin_exists = db.query(User).filter(
        User.role == "Admin"
    ).first()

    if admin_exists:
        raise HTTPException(
            status_code=403,
            detail="Admin already exists. Please login."
        )

    # Check if email already exists
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered."
        )

    new_user = User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password),
        role="Admin"        # Force first registered user to be Admin
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Admin registered successfully"
    }


def login_user(user: UserLogin, db: Session):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        user.password,
        existing_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        {
            "sub": existing_user.email,
            "role": existing_user.role
        }
    )

    return {
     "access_token": token,
    "token_type": "bearer",
    "role": existing_user.role,
    "username": existing_user.username,
    "employee_id": existing_user.employee_id
}