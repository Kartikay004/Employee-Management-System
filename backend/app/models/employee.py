from sqlalchemy import Column, Integer, String, Date, DECIMAL, ForeignKey
from sqlalchemy.orm import relationship
from app.database.database import Base


class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    phone = Column(String(20))
    position = Column(String(100))
    salary = Column(DECIMAL(10, 2))
    hire_date = Column(Date)

    department_id = Column(Integer, ForeignKey("departments.id"))

    department = relationship("Department", back_populates="employees")