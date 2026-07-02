from pydantic import BaseModel, EmailStr




class UserBase(BaseModel):
    username: str
    email: EmailStr
    role: str


class UserCreate(UserBase):
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(UserBase):
    id: int

    class Config:
        from_attributes = True
class UserCreateByAdmin(BaseModel):
    employee_id: int
    username: str
    email: EmailStr
    password: str
    role: str
class UserUpdate(BaseModel):
    username: str
    email: EmailStr
    role: str
class ResetPassword(BaseModel):
    current_password: str
    new_password: str