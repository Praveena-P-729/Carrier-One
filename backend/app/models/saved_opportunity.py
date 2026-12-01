import uuid
from datetime import datetime
from typing import TYPE_CHECKING
from sqlalchemy import DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.opportunity import Opportunity


class SavedOpportunity(Base):
    """
    Student bookmarks / saved opportunities with unique constraint preventing duplicate saves.
    """
    __tablename__ = "saved_opportunities"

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
    saved_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        nullable=False
    )

    __table_args__ = (
        UniqueConstraint("student_id", "opportunity_id", name="uq_student_opportunity_save"),
    )

    # Relationships
    student: Mapped["User"] = relationship(
        "User",
        backref="saved_opportunities"
    )
    opportunity: Mapped["Opportunity"] = relationship(
        "Opportunity",
        back_populates="saved_by_students"
    )

    def __repr__(self) -> str:
        return f"<SavedOpportunity(student_id={self.student_id}, opportunity_id={self.opportunity_id})>"
