import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from app.database.session import get_db
from app.api.deps import get_current_user
from app.models.user import User, UserRole
from app.models.student import StudentProfile
from app.models.opportunity import Opportunity
from app.schemas.eligibility import EligibilityCheckResponse
from app.services.eligibility_service import evaluate_eligibility

router = APIRouter()


@router.get("/check/{opportunity_id}", response_model=EligibilityCheckResponse)
def check_opportunity_eligibility(
    opportunity_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Evaluate deterministic eligibility between authenticated student profile and targeted opportunity.
    """
    opportunity = (
        db.query(Opportunity)
        .options(joinedload(Opportunity.company))
        .filter(Opportunity.id == opportunity_id)
        .first()
    )

    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity not found."
        )

    # Fetch student profile
    student_profile = (
        db.query(StudentProfile)
        .filter(StudentProfile.user_id == current_user.id)
        .first()
    )

    return evaluate_eligibility(student_profile, opportunity)
