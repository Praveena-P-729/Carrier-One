import uuid
from typing import List, Optional, TYPE_CHECKING
from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User


class StudentProfile(Base, TimestampMixin):
    __tablename__ = "student_profiles"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        index=True,
        nullable=False
    )
    full_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )
    phone: Mapped[Optional[str]] = mapped_column(
        String(50),
        nullable=True
    )
    college: Mapped[Optional[str]] = mapped_column(
        String(255),
        nullable=True
    )
    degree: Mapped[Optional[str]] = mapped_column(
        String(100),
        nullable=True
    )
    department: Mapped[Optional[str]] = mapped_column(
        String(100),
        nullable=True
    )
    graduation_year: Mapped[Optional[int]] = mapped_column(
        Integer,
        nullable=True
    )
    location: Mapped[Optional[str]] = mapped_column(
        String(150),
        nullable=True
    )
    professional_summary: Mapped[Optional[str]] = mapped_column(
        Text,
        nullable=True
    )
    skills: Mapped[List[str]] = mapped_column(
        JSONB,
        default=list,
        nullable=False
    )
    linkedin_url: Mapped[Optional[str]] = mapped_column(
        String(255),
        nullable=True
    )
    github_url: Mapped[Optional[str]] = mapped_column(
        String(255),
        nullable=True
    )
    resume_url: Mapped[Optional[str]] = mapped_column(
        String(512),
        nullable=True
    )

    # Relationships
    user: Mapped["User"] = relationship(
        "User",
        back_populates="student_profile"
    )

    def __repr__(self) -> str:
        return f"<StudentProfile(id={self.id}, user_id={self.user_id}, full_name='{self.full_name}')>"
