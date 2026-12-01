import uuid
from datetime import datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class PublicRole(str, Enum):
    STUDENT = "student"
    RECRUITER = "recruiter"


class UserRoleSchema(str, Enum):
    STUDENT = "student"
    RECRUITER = "recruiter"
    ADMIN = "admin"


class UserBase(BaseModel):
    email: EmailStr


class UserRegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, description="Password must be at least 8 characters long")
    role: PublicRole = Field(default=PublicRole.STUDENT, description="Public roles: student or recruiter")
    full_name: str = Field(..., min_length=2, max_length=255)
    
    # Optional fields for recruiter on initial registration
    organization_name: Optional[str] = Field(None, max_length=255)
    job_title: Optional[str] = Field(None, max_length=150)
    organization_website: Optional[str] = Field(None, max_length=255)

    # Optional admin provisioning key
    admin_secret: Optional[str] = None


class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(UserBase):
    id: uuid.UUID
    role: UserRoleSchema
    is_active: bool
    is_verified: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
