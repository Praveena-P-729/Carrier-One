import uuid
from typing import Any, Dict
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.models.user import User, UserRole
from app.models.company import Company
from app.models.membership import RecruiterCompanyMembership
from app.models.recruiter import RecruiterProfile

router = APIRouter()


@router.get("/my-company")
def get_my_company(
    current_user: User = Depends(require_role([UserRole.RECRUITER, UserRole.ADMIN])),
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    """
    Get the recruiter's associated organization, its verification status, and team members.
    """
    # 1. Find recruiter profile
    recruiter = db.query(RecruiterProfile).filter(RecruiterProfile.user_id == current_user.id).first()
    if not recruiter or not recruiter.company_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No organization associated with this recruiter profile."
        )

    company = db.query(Company).filter(Company.id == recruiter.company_id).first()
    if not company:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Organization not found in database."
        )

    # 2. Get all team memberships for this company
    memberships = (
        db.query(RecruiterCompanyMembership)
        .filter(RecruiterCompanyMembership.company_id == company.id)
        .all()
    )

    members_list = []
    for m in memberships:
        u = db.query(User).filter(User.id == m.user_id).first()
        r_prof = db.query(RecruiterProfile).filter(RecruiterProfile.user_id == m.user_id).first()
        members_list.append({
            "user_id": str(m.user_id),
            "email": u.email if u else None,
            "full_name": r_prof.full_name if r_prof else (u.full_name if u else "Team Member"),
            "job_title": r_prof.job_title if r_prof else "Recruiter",
            "role_in_company": m.role_in_company,
            "joined_at": m.created_at.isoformat() if m.created_at else None,
        })

    return {
        "success": True,
        "company": {
            "id": str(company.id),
            "name": company.name,
            "website": company.website,
            "industry": company.industry,
            "company_size": company.company_size,
            "location": company.location,
            "description": company.description,
            "logo_url": company.logo_url,
            "is_verified": company.is_verified,
            "verification_status": "VERIFIED" if company.is_verified else "PENDING_VERIFICATION",
            "created_at": company.created_at.isoformat() if company.created_at else None,
            "team_members": members_list
        }
    }
