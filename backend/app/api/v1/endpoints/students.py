from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Any, Dict

from app.api.deps import get_current_user, require_role
from app.database.session import get_db
from app.models.user import User, UserRole
from app.models.student import StudentProfile
from app.schemas.student import StudentProfileUpdate, StudentProfileResponse

router = APIRouter()


@router.get("/profile", response_model=Dict[str, Any])
def get_student_profile(
    current_user: User = Depends(require_role([UserRole.STUDENT, UserRole.ADMIN])),
    db: Session = Depends(get_db)
):
    """
    Get current student's full profile.
    """
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student profile not found. Please contact support."
        )

    return {
        "success": True,
        "profile": {
            "id": str(profile.id),
            "user_id": str(profile.user_id),
            "email": current_user.email,
            "full_name": profile.full_name,
            "phone": profile.phone,
            "college": profile.college,
            "degree": profile.degree,
            "department": profile.department,
            "graduation_year": profile.graduation_year,
            "location": profile.location,
            "professional_summary": profile.professional_summary,
            "skills": profile.skills or [],
            "linkedin_url": profile.linkedin_url,
            "github_url": profile.github_url,
            "created_at": profile.created_at.isoformat() if profile.created_at else None,
            "updated_at": profile.updated_at.isoformat() if profile.updated_at else None,
        }
    }


@router.put("/profile", response_model=Dict[str, Any])
def update_student_profile(
    update_data: StudentProfileUpdate,
    current_user: User = Depends(require_role([UserRole.STUDENT])),
    db: Session = Depends(get_db)
):
    """
    Update student profile information.
    """
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if not profile:
        # Auto-create if somehow missing
        profile = StudentProfile(
            user_id=current_user.id,
            full_name=update_data.full_name or "Student",
            skills=[]
        )
        db.add(profile)
        db.flush()

    data_dict = update_data.model_dump(exclude_unset=True)

    # Apply updates
    for field, value in data_dict.items():
        if hasattr(profile, field):
            setattr(profile, field, value)

    db.commit()
    db.refresh(profile)

    return {
        "success": True,
        "message": "Student profile updated successfully.",
        "profile": {
            "id": str(profile.id),
            "user_id": str(profile.user_id),
            "email": current_user.email,
            "full_name": profile.full_name,
            "phone": profile.phone,
            "college": profile.college,
            "degree": profile.degree,
            "department": profile.department,
            "graduation_year": profile.graduation_year,
            "location": profile.location,
            "professional_summary": profile.professional_summary,
            "skills": profile.skills or [],
            "linkedin_url": profile.linkedin_url,
            "github_url": profile.github_url,
            "updated_at": profile.updated_at.isoformat() if profile.updated_at else None,
        }
    }
