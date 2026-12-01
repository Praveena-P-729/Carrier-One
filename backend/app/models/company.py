import uuid
from typing import List, Optional, TYPE_CHECKING
from sqlalchemy import Boolean, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.recruiter import RecruiterProfile
    from app.models.membership import RecruiterCompanyMembership
    from app.models.opportunity import Opportunity


class Company(Base, TimestampMixin):
    __tablename__ = "companies"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True
    )
    name: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        index=True,
        nullable=False
    )
    website: Mapped[Optional[str]] = mapped_column(
        String(255),
        nullable=True
    )
    industry: Mapped[Optional[str]] = mapped_column(
        String(100),
        nullable=True
    )
    company_size: Mapped[Optional[str]] = mapped_column(
        String(50),
        nullable=True
    )
    location: Mapped[Optional[str]] = mapped_column(
        String(255),
        nullable=True
    )
    description: Mapped[Optional[str]] = mapped_column(
        Text,
        nullable=True
    )
    logo_url: Mapped[Optional[str]] = mapped_column(
        String(500),
        nullable=True
    )
    is_verified: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False
    )

    # Relationships
    recruiters: Mapped[List["RecruiterProfile"]] = relationship(
        "RecruiterProfile",
        back_populates="company"
    )
    memberships: Mapped[List["RecruiterCompanyMembership"]] = relationship(
        "RecruiterCompanyMembership",
        back_populates="company",
        cascade="all, delete-orphan"
    )
    opportunities: Mapped[List["Opportunity"]] = relationship(
        "Opportunity",
        back_populates="company",
        cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Company(id={self.id}, name='{self.name}', is_verified={self.is_verified})>"
