import enum
import uuid
from datetime import datetime
from typing import List, Optional, TYPE_CHECKING
from sqlalchemy import DateTime, Enum as SQLEnum, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.opportunity import Opportunity


class ApplicationStatus(str, enum.Enum):
    SAVED = "saved"
    READY_TO_APPLY = "ready_to_apply"
    APPLIED = "applied"
    ASSESSMENT = "assessment"
    INTERVIEW = "interview"
    SELECTED = "selected"
    REJECTED = "rejected"
    WITHDRAWN = "withdrawn"


class Application(Base, TimestampMixin):
    """
    Student job and internship applications tracking both integrated CareerOne submissions
    and external applications recorded by students for progress management.
    """
    __tablename__ = "applications"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True
    )
    student_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False
    )
    opportunity_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("opportunities.id", ondelete="CASCADE"),
        index=True,
        nullable=False
    )
    status: Mapped[ApplicationStatus] = mapped_column(
        SQLEnum(ApplicationStatus, name="application_status_enum", native_enum=False),
        default=ApplicationStatus.APPLIED,
        index=True,
        nullable=False
    )
    resume_url: Mapped[Optional[str]] = mapped_column(
        String(512),
        nullable=True
    )
    application_date: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        nullable=False
    )
    notes: Mapped[Optional[str]] = mapped_column(
        Text,
        nullable=True
    )
    is_external: Mapped[bool] = mapped_column(
        String(20),
        default="no",
        nullable=False
    )

    # Relationships
    student: Mapped["User"] = relationship(
        "User",
        backref="applications"
    )
    opportunity: Mapped["Opportunity"] = relationship(
        "Opportunity",
        back_populates="applications"
    )
    status_history: Mapped[List["ApplicationStatusHistory"]] = relationship(
        "ApplicationStatusHistory",
        back_populates="application",
        cascade="all, delete-orphan",
        order_by="desc(ApplicationStatusHistory.created_at)"
    )

    def __repr__(self) -> str:
        return f"<Application(id={self.id}, student_id={self.student_id}, status='{self.status}')>"


class ApplicationStatusHistory(Base):
    """
    Audit log of every application state change with timestamp and optional notes.
    """
    __tablename__ = "application_status_history"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True
    )
    application_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("applications.id", ondelete="CASCADE"),
        index=True,
        nullable=False
    )
    previous_status: Mapped[Optional[str]] = mapped_column(
        String(50),
        nullable=True
    )
    new_status: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )
    comment: Mapped[Optional[str]] = mapped_column(
        Text,
        nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        nullable=False
    )

    # Relationships
    application: Mapped["Application"] = relationship(
        "Application",
        back_populates="status_history"
    )
