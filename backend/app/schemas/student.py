import uuid
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field, HttpUrl


class StudentProfileBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    phone: Optional[str] = Field(None, max_length=50)
    college: Optional[str] = Field(None, max_length=255)
    degree: Optional[str] = Field(None, max_length=100)
    department: Optional[str] = Field(None, max_length=100)
    graduation_year: Optional[int] = Field(None, ge=1970, le=2040)
    location: Optional[str] = Field(None, max_length=150)
    professional_summary: Optional[str] = None
    skills: List[str] = Field(default_factory=list)
    linkedin_url: Optional[str] = Field(None, max_length=255)
    github_url: Optional[str] = Field(None, max_length=255)


class StudentProfileCreate(StudentProfileBase):
    pass


class StudentProfileUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=255)
    phone: Optional[str] = Field(None, max_length=50)
    college: Optional[str] = Field(None, max_length=255)
    degree: Optional[str] = Field(None, max_length=100)
    department: Optional[str] = Field(None, max_length=100)
    graduation_year: Optional[int] = Field(None, ge=1970, le=2040)
    location: Optional[str] = Field(None, max_length=150)
    professional_summary: Optional[str] = None
    skills: Optional[List[str]] = None
    linkedin_url: Optional[str] = Field(None, max_length=255)
    github_url: Optional[str] = Field(None, max_length=255)


class StudentProfileResponse(StudentProfileBase):
    id: uuid.UUID
    user_id: uuid.UUID
    email: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
