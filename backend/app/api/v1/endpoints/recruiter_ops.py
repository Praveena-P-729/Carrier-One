import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from app.database.session import get_db
from app.api.deps import get_current_user
from app.models.user import User, UserRole
from app.models.recruiter import RecruiterProfile
from app.models.opportunity import Opportunity, OpportunityStatus
from app.models.application import Application, ApplicationStatus, ApplicationStatusHistory
from app.models.student import StudentProfile
from app.schemas.opportunity import OpportunityCreateRequest, OpportunityDetailResponse
from app.schemas.application import ApplicationResponse, ApplicationUpdateRequest

router = APIRouter()


def require_recruiter_profile(current_user: User, db: Session) -> RecruiterProfile:
    if current_user.role not in [UserRole.RECRUITER, UserRole.ADMIN]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access restricted to hiring team members."
        )

    profile = db.query(RecruiterProfile).filter(RecruiterProfile.user_id == current_user.id).first()
    if not profile or not profile.company_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Recruiter company organization profile must be established before managing opportunities."
        )
    return profile


@router.post("/opportunities", response_model=OpportunityDetailResponse, status_code=status.HTTP_201_CREATED)
def create_recruiter_opportunity(
    payload: OpportunityCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Publish a new career opportunity on behalf of the recruiter's verified organization.
    """
    recruiter = require_recruiter_profile(current_user, db)

    opp = Opportunity(
        id=uuid.uuid4(),
        company_id=recruiter.company_id,
        title=payload.title.strip(),
        opportunity_type=payload.opportunity_type,
        work_mode=payload.work_mode,
        location=payload.location.strip(),
        description=payload.description.strip(),
        responsibilities=payload.responsibilities or [],
        eligible_degrees=payload.eligible_degrees or [],
        eligible_departments=payload.eligible_departments or [],
        eligible_graduation_years=payload.eligible_graduation_years or [],
        required_skills=payload.required_skills or [],
        preferred_skills=payload.preferred_skills or [],
        min_experience_years=payload.min_experience_years,
        max_experience_years=payload.max_experience_years,
        min_cgpa=payload.min_cgpa,
        salary_or_stipend=payload.salary_or_stipend.strip(),
        application_deadline=payload.application_deadline,
        application_method=payload.application_method,
        external_url=payload.external_url,
        status=OpportunityStatus.ACTIVE,
        source="recruiter_verified"
    )
    db.add(opp)
    db.commit()

    return db.query(Opportunity).options(joinedload(Opportunity.company)).filter(Opportunity.id == opp.id).first()


@router.get("/opportunities", response_model=List[OpportunityDetailResponse])
def get_recruiter_opportunities(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    List all opportunities published by the authenticated recruiter's organization.
    """
    recruiter = require_recruiter_profile(current_user, db)
    return (
        db.query(Opportunity)
        .options(joinedload(Opportunity.company))
        .filter(Opportunity.company_id == recruiter.company_id)
        .order_by(Opportunity.created_at.desc())
        .all()
    )


@router.get("/opportunities/{opportunity_id}/applicants", response_model=List[ApplicationResponse])
def get_opportunity_applicants(
    opportunity_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Retrieve candidate applications for a specific opportunity owned by the recruiter's company.
    """
    recruiter = require_recruiter_profile(current_user, db)

    opp = db.query(Opportunity).filter(
        Opportunity.id == opportunity_id,
        Opportunity.company_id == recruiter.company_id
    ).first()

    if not opp:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity not found or not owned by your company."
        )

    return (
        db.query(Application)
        .options(
            joinedload(Application.opportunity).joinedload(Opportunity.company),
            joinedload(Application.status_history)
        )
        .filter(Application.opportunity_id == opportunity_id)
        .order_by(Application.created_at.desc())
        .all()
    )


@router.patch("/applicants/{application_id}/status", response_model=ApplicationResponse)
def update_applicant_status(
    application_id: uuid.UUID,
    payload: ApplicationUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Recruiter pipeline control: move applicant across stages (Shortlist, Interview, Offer, Reject).
    """
    recruiter = require_recruiter_profile(current_user, db)

    app_record = (
        db.query(Application)
        .join(Opportunity, Application.opportunity_id == Opportunity.id)
        .filter(
            Application.id == application_id,
            Opportunity.company_id == recruiter.company_id
        )
        .first()
    )

    if not app_record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found under your organization's postings."
        )

    if payload.status and payload.status != app_record.status:
        prev = app_record.status.value
        app_record.status = payload.status
        history = ApplicationStatusHistory(
            id=uuid.uuid4(),
            application_id=app_record.id,
            previous_status=prev,
            new_status=payload.status.value,
            comment=payload.comment or f"Status updated by {recruiter.full_name} ({recruiter.job_title})."
        )
        db.add(history)

    db.commit()

    return db.query(Application).options(
        joinedload(Application.opportunity).joinedload(Opportunity.company),
        joinedload(Application.status_history)
    ).filter(Application.id == app_record.id).first()
