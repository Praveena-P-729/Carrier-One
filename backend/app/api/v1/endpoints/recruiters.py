from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Any, Dict

from app.api.deps import get_current_user, require_role
from app.database.session import get_db
from app.models.user import User, UserRole
from app.models.recruiter import RecruiterProfile
from app.models.company import Company
from app.schemas.recruiter import RecruiterProfileUpdate, RecruiterProfileResponse

router = APIRouter()


@router.get("/profile", response_model=Dict[str, Any])
def get_recruiter_profile(
    current_user: User = Depends(require_role([UserRole.RECRUITER, UserRole.ADMIN])),
    db: Session = Depends(get_db)
):
    """
    Get current recruiter's full profile and company details.
    """
    profile = db.query(RecruiterProfile).filter(RecruiterProfile.user_id == current_user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recruiter profile not found."
        )

    company = None
    if profile.company_id:
        c = db.query(Company).filter(Company.id == profile.company_id).first()
        if c:
            company = {
                "id": str(c.id),
                "name": c.name,
                "website": c.website,
                "description": c.description,
                "is_verified": c.is_verified,
            }

    return {
        "success": True,
        "profile": {
            "id": str(profile.id),
            "user_id": str(profile.user_id),
            "full_name": profile.full_name,
            "work_email": profile.work_email,
            "job_title": profile.job_title,
            "organization_name": profile.organization_name,
            "organization_website": profile.organization_website,
            "phone": profile.phone,
            "company_id": str(profile.company_id) if profile.company_id else None,
            "company": company,
            "created_at": profile.created_at.isoformat() if profile.created_at else None,
            "updated_at": profile.updated_at.isoformat() if profile.updated_at else None,
        }
    }


@router.put("/profile", response_model=Dict[str, Any])
def update_recruiter_profile(
    update_data: RecruiterProfileUpdate,
    current_user: User = Depends(require_role([UserRole.RECRUITER])),
    db: Session = Depends(get_db)
):
    """
    Update recruiter profile and synchronize organization details.
    """
    profile = db.query(RecruiterProfile).filter(RecruiterProfile.user_id == current_user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recruiter profile not found."
        )

    data_dict = update_data.model_dump(exclude_unset=True)

    # If organization name changed, update company association
    if "organization_name" in data_dict and data_dict["organization_name"]:
        org_name = data_dict["organization_name"].strip()
        company = db.query(Company).filter(Company.name.ilike(org_name)).first()
        if not company:
            company = Company(
                name=org_name,
                website=data_dict.get("organization_website") or profile.organization_website,
                is_verified=False
            )
            db.add(company)
            db.flush()
        profile.company_id = company.id

    for field, value in data_dict.items():
        if hasattr(profile, field):
            setattr(profile, field, value)

    db.commit()
    db.refresh(profile)

    return {
        "success": True,
        "message": "Recruiter profile updated successfully.",
        "profile": {
            "id": str(profile.id),
            "user_id": str(profile.user_id),
            "full_name": profile.full_name,
            "work_email": profile.work_email,
            "job_title": profile.job_title,
            "organization_name": profile.organization_name,
            "organization_website": profile.organization_website,
            "phone": profile.phone,
            "updated_at": profile.updated_at.isoformat() if profile.updated_at else None,
        }
    }
