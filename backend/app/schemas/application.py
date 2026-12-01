import uuid
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from app.models.application import ApplicationStatus
from app.schemas.opportunity import OpportunitySummaryResponse


class StatusHistoryResponse(BaseModel):
    id: uuid.UUID
    previous_status: Optional[str] = None
    new_status: str
    comment: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ApplicationCreateRequest(BaseModel):
    opportunity_id: uuid.UUID
    resume_url: Optional[str] = None
    notes: Optional[str] = None
    is_external: Optional[str] = "no"


class ApplicationUpdateRequest(BaseModel):
    status: Optional[ApplicationStatus] = None
    notes: Optional[str] = None
    comment: Optional[str] = None


class ApplicationResponse(BaseModel):
    id: uuid.UUID
    student_id: uuid.UUID
    opportunity_id: uuid.UUID
    status: ApplicationStatus
    resume_url: Optional[str] = None
    application_date: datetime
    notes: Optional[str] = None
    is_external: str
    opportunity: OpportunitySummaryResponse
    status_history: List[StatusHistoryResponse] = []
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ApplicationMetricsResponse(BaseModel):
    total_applications: int
    active_applications: int
    interviews: int
    offers: int
    rejections: int
    selection_rate_percent: float


class SavedOpportunityResponse(BaseModel):
    id: uuid.UUID
    opportunity_id: uuid.UUID
    saved_at: datetime
    opportunity: OpportunitySummaryResponse

    model_config = ConfigDict(from_attributes=True)
