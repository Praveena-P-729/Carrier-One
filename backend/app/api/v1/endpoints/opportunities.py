import math
import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_, func
from sqlalchemy.orm import Session, joinedload
from app.database.session import get_db
from app.models.opportunity import Opportunity, OpportunityType, WorkMode, OpportunityStatus
from app.models.company import Company
from app.schemas.opportunity import (
    OpportunitySummaryResponse,
    OpportunityDetailResponse,
    PaginatedOpportunitiesResponse,
)

router = APIRouter()


@router.get("", response_model=PaginatedOpportunitiesResponse)
def list_opportunities(
    q: Optional[str] = Query(None, description="Search keyword in title, description, or company"),
    opportunity_type: Optional[OpportunityType] = Query(None),
    work_mode: Optional[WorkMode] = Query(None),
    location: Optional[str] = Query(None),
    skill: Optional[str] = Query(None, description="Filter by required skill"),
    featured_only: Optional[bool] = Query(False),
    page: int = Query(1, ge=1),
    limit: int = Query(12, ge=1, le=50),
    sort_by: str = Query("newest", pattern="^(newest|deadline_soon)$"),
    db: Session = Depends(get_db)
):
    """
    Search, filter, and paginate through verified opportunities.
    """
    query = (
        db.query(Opportunity)
        .join(Company, Opportunity.company_id == Company.id)
        .options(joinedload(Opportunity.company))
        .filter(Opportunity.status == OpportunityStatus.ACTIVE)
    )

    # Search filter
    if q:
        search_filter = f"%{q.strip()}%"
        query = query.filter(
            or_(
                Opportunity.title.ilike(search_filter),
                Opportunity.description.ilike(search_filter),
                Company.name.ilike(search_filter),
                Opportunity.location.ilike(search_filter),
            )
        )

    # Specific attribute filters
    if opportunity_type:
        query = query.filter(Opportunity.opportunity_type == opportunity_type)
    if work_mode:
        query = query.filter(Opportunity.work_mode == work_mode)
    if location:
        query = query.filter(Opportunity.location.ilike(f"%{location.strip()}%"))
    if featured_only:
        query = query.filter(Opportunity.is_featured == True)
    if skill:
        # Check inside JSONB required_skills array
        query = query.filter(
            func.jsonb_path_exists(
                Opportunity.required_skills,
                f'$[*] ? (@ like_regex "(?i){skill.strip()}")'
            )
        )

    # Sorting
    if sort_by == "deadline_soon":
        query = query.order_by(Opportunity.application_deadline.asc().nullslast())
    else:
        query = query.order_by(Opportunity.is_featured.desc(), Opportunity.created_at.desc())

    total = query.count()
    total_pages = math.ceil(total / limit) if total > 0 else 1
    offset = (page - 1) * limit
    items = query.offset(offset).limit(limit).all()

    return PaginatedOpportunitiesResponse(
        total=total,
        page=page,
        limit=limit,
        total_pages=total_pages,
        items=items
    )


@router.get("/{opportunity_id}", response_model=OpportunityDetailResponse)
def get_opportunity_detail(
    opportunity_id: uuid.UUID,
    db: Session = Depends(get_db)
):
    """
    Retrieve full details for an individual opportunity including company context.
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

    return opportunity
