import uuid
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from app.models.opportunity import OpportunityType, WorkMode, OpportunityStatus


class CompanySummary(BaseModel):
    id: uuid.UUID
    name: str
    website: Optional[str] = None
    industry: Optional[str] = None
    company_size: Optional[str] = None
    location: Optional[str] = None
    logo_url: Optional[str] = None
    is_verified: bool = False

    model_config = ConfigDict(from_attributes=True)


class OpportunitySummaryResponse(BaseModel):
    id: uuid.UUID
    title: str
    opportunity_type: OpportunityType
    work_mode: WorkMode
    location: str
    description: str
    salary_or_stipend: str
    application_deadline: Optional[datetime] = None
    application_method: str
    external_url: Optional[str] = None
    status: OpportunityStatus
    is_featured: bool
    source: str
    required_skills: List[str]
    preferred_skills: List[str]
    eligible_degrees: List[str]
    eligible_departments: List[str]
    eligible_graduation_years: List[int]
    min_experience_years: int
    company: CompanySummary
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class OpportunityDetailResponse(OpportunitySummaryResponse):
    responsibilities: List[str]
    max_experience_years: int
    min_cgpa: Optional[float] = None
    company_id: uuid.UUID


class PaginatedOpportunitiesResponse(BaseModel):
    total: int
    page: int
    limit: int
    total_pages: int
    items: List[OpportunitySummaryResponse]


class OpportunityCreateRequest(BaseModel):
    title: str
    opportunity_type: OpportunityType = OpportunityType.FULL_TIME
    work_mode: WorkMode = WorkMode.HYBRID
    location: str = "Bangalore, India"
    description: str
    responsibilities: List[str] = []
    eligible_degrees: List[str] = []
    eligible_departments: List[str] = []
    eligible_graduation_years: List[int] = []
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    min_experience_years: int = 0
    max_experience_years: int = 2
    min_cgpa: Optional[float] = None
    salary_or_stipend: str = "Competitive"
    application_deadline: Optional[datetime] = None
    application_method: str = "integrated"
    external_url: Optional[str] = None
