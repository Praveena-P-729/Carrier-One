import uuid
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class CompanyBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    website: Optional[str] = Field(None, max_length=255)
    industry: Optional[str] = Field(None, max_length=100)
    company_size: Optional[str] = Field(None, max_length=50)
    location: Optional[str] = Field(None, max_length=255)
    description: Optional[str] = None
    logo_url: Optional[str] = Field(None, max_length=500)


class CompanyCreate(CompanyBase):
    pass


class CompanyUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=255)
    website: Optional[str] = Field(None, max_length=255)
    industry: Optional[str] = Field(None, max_length=100)
    company_size: Optional[str] = Field(None, max_length=50)
    location: Optional[str] = Field(None, max_length=255)
    description: Optional[str] = None
    logo_url: Optional[str] = Field(None, max_length=500)
    is_verified: Optional[bool] = None


class CompanyResponse(CompanyBase):
    id: uuid.UUID
    is_verified: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class RecruiterProfileBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    work_email: EmailStr
    job_title: str = Field(..., min_length=2, max_length=150)
    organization_name: str = Field(..., min_length=2, max_length=255)
    organization_website: Optional[str] = Field(None, max_length=255)
    phone: Optional[str] = Field(None, max_length=50)


class RecruiterProfileCreate(RecruiterProfileBase):
    company_id: Optional[uuid.UUID] = None


class RecruiterProfileUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=255)
    work_email: Optional[EmailStr] = None
    job_title: Optional[str] = Field(None, min_length=2, max_length=150)
    organization_name: Optional[str] = Field(None, min_length=2, max_length=255)
    organization_website: Optional[str] = Field(None, max_length=255)
    phone: Optional[str] = Field(None, max_length=50)
    company_id: Optional[uuid.UUID] = None


class RecruiterProfileResponse(RecruiterProfileBase):
    id: uuid.UUID
    user_id: uuid.UUID
    company_id: Optional[uuid.UUID] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
