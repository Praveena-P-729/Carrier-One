import enum
import uuid
from datetime import datetime
from typing import List, Optional, TYPE_CHECKING
from sqlalchemy import Boolean, DateTime, Enum as SQLEnum, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.company import Company
    from app.models.application import Application
    from app.models.saved_opportunity import SavedOpportunity


class OpportunityType(str, enum.Enum):
    INTERNSHIP = "internship"
    FULL_TIME = "full_time"
    PART_TIME = "part_time"
    GRADUATE_TRAINEE = "graduate_trainee"
    ENTRY_LEVEL = "entry_level"


class WorkMode(str, enum.Enum):
    REMOTE = "remote"
    HYBRID = "hybrid"
    ON_SITE = "on_site"


class OpportunityStatus(str, enum.Enum):
    DRAFT = "draft"
    PENDING_APPROVAL = "pending_approval"
    ACTIVE = "active"
    PAUSED = "paused"
    CLOSED = "closed"


class Opportunity(Base, TimestampMixin):
    """
    Career opportunities created by recruiters or aggregated from verified campus sources.
    Contains strict requirement criteria used by the deterministic eligibility checker.
    """
    __tablename__ = "opportunities"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True
    )
    company_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("companies.id", ondelete="CASCADE"),
        index=True,
        nullable=False
    )
    title: Mapped[str] = mapped_column(
        String(255),
        index=True,
        nullable=False
    )
    opportunity_type: Mapped[OpportunityType] = mapped_column(
        SQLEnum(OpportunityType, name="opportunity_type_enum", native_enum=False),
        default=OpportunityType.FULL_TIME,
        index=True,
        nullable=False
    )
    work_mode: Mapped[WorkMode] = mapped_column(
        SQLEnum(WorkMode, name="work_mode_enum", native_enum=False),
        default=WorkMode.HYBRID,
        index=True,
        nullable=False
    )
    location: Mapped[str] = mapped_column(
        String(150),
        default="Bangalore, India",
        nullable=False
    )
    description: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )
    responsibilities: Mapped[List[str]] = mapped_column(
        JSONB,
        default=list,
        nullable=False
    )
    
    # Eligibility & Requirements Engine Criteria
    eligible_degrees: Mapped[List[str]] = mapped_column(
        JSONB,
        default=list,  # e.g., ["B.Tech", "B.E.", "MCA", "B.Sc"]
        nullable=False
    )
    eligible_departments: Mapped[List[str]] = mapped_column(
        JSONB,
        default=list,  # e.g., ["Computer Science", "Information Technology", "Electronics"]
        nullable=False
    )
    eligible_graduation_years: Mapped[List[int]] = mapped_column(
        JSONB,
        default=list,  # e.g., [2025, 2026, 2027]
        nullable=False
    )
    required_skills: Mapped[List[str]] = mapped_column(
        JSONB,
        default=list,  # e.g., ["Python", "FastAPI", "React", "PostgreSQL"]
        nullable=False
    )
    preferred_skills: Mapped[List[str]] = mapped_column(
        JSONB,
        default=list,  # e.g., ["Docker", "AWS", "Redis"]
        nullable=False
    )
    min_experience_years: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False
    )
    max_experience_years: Mapped[int] = mapped_column(
        Integer,
        default=2,
        nullable=False
    )
    min_cgpa: Mapped[Optional[float]] = mapped_column(
        Numeric(4, 2),
        nullable=True
    )

    # Compensation & Details
    salary_or_stipend: Mapped[str] = mapped_column(
        String(100),
        default="Competitive / Market Standard",
        nullable=False
    )
    application_deadline: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )
    application_method: Mapped[str] = mapped_column(
        String(50),
        default="integrated",  # 'integrated' (CareerOne 1-click) or 'external'
        nullable=False
    )
    external_url: Mapped[Optional[str]] = mapped_column(
        String(512),
        nullable=True
    )
    status: Mapped[OpportunityStatus] = mapped_column(
        SQLEnum(OpportunityStatus, name="opportunity_status_enum", native_enum=False),
        default=OpportunityStatus.ACTIVE,
        index=True,
        nullable=False
    )
    is_featured: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False
    )
    source: Mapped[str] = mapped_column(
        String(50),
        default="recruiter_verified",
        nullable=False
    )

    # Relationships
    company: Mapped["Company"] = relationship(
        "Company",
        back_populates="opportunities"
    )
    applications: Mapped[List["Application"]] = relationship(
        "Application",
        back_populates="opportunity",
        cascade="all, delete-orphan"
    )
    saved_by_students: Mapped[List["SavedOpportunity"]] = relationship(
        "SavedOpportunity",
        back_populates="opportunity",
        cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Opportunity(id={self.id}, title='{self.title}', status='{self.status}')>"
