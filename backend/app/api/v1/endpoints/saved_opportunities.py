import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from app.database.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.models.opportunity import Opportunity
from app.models.saved_opportunity import SavedOpportunity
from app.schemas.application import SavedOpportunityResponse

router = APIRouter()


@router.post("/{opportunity_id}", response_model=SavedOpportunityResponse, status_code=status.HTTP_201_CREATED)
def save_opportunity(
    opportunity_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Bookmark an opportunity for later review.
    """
    opportunity = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity not found."
        )

    existing = db.query(SavedOpportunity).filter(
        SavedOpportunity.student_id == current_user.id,
        SavedOpportunity.opportunity_id == opportunity_id
    ).first()

    if existing:
        return existing

    saved = SavedOpportunity(
        id=uuid.uuid4(),
        student_id=current_user.id,
        opportunity_id=opportunity_id
    )
    db.add(saved)
    db.commit()

    return db.query(SavedOpportunity).options(
        joinedload(SavedOpportunity.opportunity).joinedload(Opportunity.company)
    ).filter(SavedOpportunity.id == saved.id).first()


@router.delete("/{opportunity_id}", status_code=status.HTTP_204_NO_CONTENT)
def unsave_opportunity(
    opportunity_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Remove an opportunity from bookmarks.
    """
    saved = db.query(SavedOpportunity).filter(
        SavedOpportunity.student_id == current_user.id,
        SavedOpportunity.opportunity_id == opportunity_id
    ).first()

    if saved:
        db.delete(saved)
        db.commit()
    return None


@router.get("", response_model=List[SavedOpportunityResponse])
def get_saved_opportunities(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Retrieve all opportunities bookmarked by the authenticated user.
    """
    return (
        db.query(SavedOpportunity)
        .options(joinedload(SavedOpportunity.opportunity).joinedload(Opportunity.company))
        .filter(SavedOpportunity.student_id == current_user.id)
        .order_by(SavedOpportunity.saved_at.desc())
        .all()
    )
