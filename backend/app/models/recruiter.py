import uuid
from typing import Optional, TYPE_CHECKING
from sqlalchemy import ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.company import Company


class RecruiterProfile(Base, TimestampMixin):
    __tablename__ = "recruiter_profiles"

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
    company_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("companies.id", ondelete="SET NULL"),
        index=True,
        nullable=True
    )
    full_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )
    work_email: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )
    job_title: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )
    organization_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )
    organization_website: Mapped[Optional[str]] = mapped_column(
        String(255),
        nullable=True
    )
    phone: Mapped[Optional[str]] = mapped_column(
        String(50),
        nullable=True
    )
    verification_status: Mapped[str] = mapped_column(
        String(50),
        default="pending",
        nullable=False
    )

    @property
    def company_name(self) -> str:
        return self.organization_name

    @property
    def designation(self) -> str:
        return self.job_title

    @property
    def company_website(self) -> Optional[str]:
        return self.organization_website

    # Relationships
    user: Mapped["User"] = relationship(
        "User",
        back_populates="recruiter_profile"
    )
    company: Mapped[Optional["Company"]] = relationship(
        "Company",
        back_populates="recruiters"
    )

    def __repr__(self) -> str:
        return f"<RecruiterProfile(id={self.id}, user_id={self.user_id}, full_name='{self.full_name}')>"
