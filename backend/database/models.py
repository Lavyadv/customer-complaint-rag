from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from database.db import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(200), unique=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(20), default="user")


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint = Column(Text, nullable=False)

    category = Column(String(100))

    subcategory = Column(String(100))

    priority = Column(String(50))

    confidence = Column(String(50))

    reason = Column(Text)

    suggested_response = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)

   