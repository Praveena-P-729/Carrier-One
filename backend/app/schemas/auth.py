import uuid
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, EmailStr, Field, model_validator
from app.models.user import UserRole


class StudentRegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    password: str = Field(..., min_length=8)
    confirm_password: str = Field(..., min_length=8)
    phone: Optional[str] = Field(None, max_length=50)
    college: Optional[str] = Field(None, max_length=255)
    degree: Optional[str] = Field(None, max_length=100)
    department: Optional[str] = Field(None, max_length=100)
    graduation_year: Optional[int] = Field(None, ge=1970, le=2040)
    terms_consent: bool = Field(default=True)

    @model_validator(mode="after")
    def verify_passwords_match(self):
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class StudentLoginRequest(BaseModel):
    email: EmailStr
    password: str
    remember_me: bool = False


class RecruiterRegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    work_email: EmailStr
    password: str = Field(..., min_length=8)
    confirm_password: str = Field(..., min_length=8)
    job_title: str = Field(..., min_length=2, max_length=150)
    phone: Optional[str] = Field(None, max_length=50)
    organization_name: str = Field(..., min_length=2, max_length=255)
    organization_website: Optional[str] = Field(None, max_length=255)
    industry: Optional[str] = Field(None, max_length=100)
    company_size: Optional[str] = Field(None, max_length=50)
    organization_location: Optional[str] = Field(None, max_length=255)
    organization_description: Optional[str] = None
    terms_consent: bool = Field(default=True)

    @model_validator(mode="after")
    def verify_passwords_match(self):
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class RecruiterLoginRequest(BaseModel):
    work_email: EmailStr
    password: str
    remember_me: bool = False


class GoogleAuthRequest(BaseModel):
    id_token: str
    intended_portal: str = Field("student", description="'student' or 'recruiter'")


class GoogleOnboardRequest(BaseModel):
    onboarding_token: str
    role: UserRole = Field(..., description="'student' or 'recruiter'")
    # Student specific
    college: Optional[str] = None
    degree: Optional[str] = None
    department: Optional[str] = None
    graduation_year: Optional[int] = None
    # Recruiter specific
    job_title: Optional[str] = None
    organization_name: Optional[str] = None
    organization_website: Optional[str] = None


class RefreshTokenRequest(BaseModel):
    refresh_token: str


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(..., min_length=8)
    confirm_password: str = Field(..., min_length=8)

    @model_validator(mode="after")
    def verify_passwords_match(self):
        if self.new_password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class AuthUserSummary(BaseModel):
    id: uuid.UUID
    email: str
    full_name: Optional[str] = None
    role: str
    profile_picture: Optional[str] = None
    is_verified: bool = False
    email_verified: bool = False


class TokenResponse(BaseModel):
    access_token: Optional[str] = None
    refresh_token: Optional[str] = None
    token_type: str = "bearer"
    user: Optional[AuthUserSummary] = None
    needs_onboarding: bool = False
    onboarding_token: Optional[str] = None
    message: Optional[str] = None
