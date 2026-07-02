from datetime import date
from pydantic import BaseModel, EmailStr


class EmployeeBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str | None = None
    position: str
    salary: float
    hire_date: date
    department_id: int


class EmployeeCreate(EmployeeBase):
    pass




class EmployeeResponse(EmployeeBase):
    id: int

    class Config:
        from_attributes = True


class EmployeeUpdate(BaseModel):
    first_name: str | None = None
    last_name: str | None = None
    email: EmailStr | None = None
    phone: str | None = None
    position: str | None = None
    salary: float | None = None
    hire_date: date | None = None
    department_id: int | None = None