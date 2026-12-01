import uuid
from typing import TYPE_CHECKING
from sqlalchemy import ForeignKey, String, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.company import Company


class RecruiterCompanyMembership(Base, TimestampMixin):
    __tablename__ = "recruiter_company_memberships"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        index=True,
        nullable=False
    )
    company_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("companies.id", ondelete="CASCADE"),
        index=True,
        nullable=False
    )
    role_in_company: Mapped[str] = mapped_column(
        String(50),
        default="OWNER",
        nullable=False
    )

    # Relationships
    user: Mapped["User"] = relationship(
        "User",
        back_populates="company_memberships"
    )
    company: Mapped["Company"] = relationship(
        "Company",
        back_populates="memberships"
    )

    __table_args__ = (
        UniqueConstraint("user_id", "company_id", name="uq_user_company_membership"),
    )

    def __repr__(self) -> str:
        return f"<RecruiterCompanyMembership(user_id={self.user_id}, company_id={self.company_id}, role={self.role_in_company})>"
