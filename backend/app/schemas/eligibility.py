import enum
import uuid
from typing import List, Optional
from pydantic import BaseModel


class EligibilityStatus(str, enum.Enum):
    ELIGIBLE = "ELIGIBLE"
    PARTIALLY_ELIGIBLE = "PARTIALLY_ELIGIBLE"
    NOT_ELIGIBLE = "NOT_ELIGIBLE"
    INSUFFICIENT_INFORMATION = "INSUFFICIENT_INFORMATION"


class CriterionStatus(str, enum.Enum):
    MATCHED = "matched"
    PARTIAL = "partial"
    MISSING = "missing"
    UNKNOWN = "unknown"


class CriterionResult(BaseModel):
    name: str
    status: CriterionStatus
    student_value: Optional[str] = None
    required_value: Optional[str] = None
    message: str


class EligibilityCheckResponse(BaseModel):
    opportunity_id: uuid.UUID
    opportunity_title: str
    company_name: str
    status: EligibilityStatus
    match_percentage: int
    summary: str
    criteria: List[CriterionResult]
    matched_skills: List[str]
    missing_skills: List[str]
    actionable_advice: List[str]
