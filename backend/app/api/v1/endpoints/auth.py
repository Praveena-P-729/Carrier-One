import uuid
from datetime import datetime, timedelta
from typing import Any, Dict, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.config import settings
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    generate_refresh_token,
    hash_refresh_token,
    create_password_reset_token,
    verify_password_reset_token,
    create_google_onboarding_token,
    verify_google_onboarding_token,
    verify_google_id_token,
)
from app.database.session import get_db
from app.models.user import User, UserRole
from app.models.student import StudentProfile
from app.models.recruiter import RecruiterProfile
from app.models.company import Company
from app.models.membership import RecruiterCompanyMembership
from app.models.refresh_token import RefreshToken
from app.schemas.auth import (
    StudentRegisterRequest,
    StudentLoginRequest,
    RecruiterRegisterRequest,
    RecruiterLoginRequest,
    GoogleAuthRequest,
    GoogleOnboardRequest,
    RefreshTokenRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    TokenResponse,
    AuthUserSummary,
)
from app.schemas.user import UserRegisterRequest, UserLoginRequest, PublicRole

router = APIRouter()


def _issue_token_response(user: User, db: Session) -> Dict[str, Any]:
    """Issue a signed JWT access token and persist a SHA-256 hashed refresh token."""
    access_token = create_access_token(
        subject=user.id,
        role=user.role.value
    )
    raw_refresh = generate_refresh_token()
    token_hash = hash_refresh_token(raw_refresh)
    expires_at = datetime.utcnow() + timedelta(days=7)

    refresh_entity = RefreshToken(
        id=uuid.uuid4(),
        user_id=user.id,
        token_hash=token_hash,
        expires_at=expires_at,
        created_at=datetime.utcnow()
    )
    db.add(refresh_entity)
    db.commit()

    user_dict: Dict[str, Any] = {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "role": user.role.value,
        "profile_picture": user.profile_picture,
        "is_verified": user.is_verified,
        "email_verified": user.email_verified,
    }
    if user.role == UserRole.RECRUITER and user.recruiter_profile:
        user_dict["organization_name"] = user.recruiter_profile.organization_name
        user_dict["job_title"] = user.recruiter_profile.job_title

    return {
        "success": True,
        "access_token": access_token,
        "refresh_token": raw_refresh,
        "token_type": "bearer",
        "user": user_dict,
        "needs_onboarding": False
    }


# =========================================================================
# 1. STUDENT AUTHENTICATION ENDPOINTS
# =========================================================================

@router.post("/student/register", status_code=status.HTTP_201_CREATED)
def register_student(
    data: StudentRegisterRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    normalized_email = data.email.lower().strip()

    existing_user = db.query(User).filter(User.email == normalized_email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists. Please sign in instead."
        )

    new_user = User(
        email=normalized_email,
        full_name=data.full_name.strip(),
        hashed_password=hash_password(data.password),
        role=UserRole.STUDENT,
        is_active=True,
        is_verified=False,
        email_verified=False
    )
    db.add(new_user)
    db.flush()

    student_profile = StudentProfile(
        user_id=new_user.id,
        full_name=data.full_name.strip(),
        phone=data.phone.strip() if data.phone else None,
        college=data.college.strip() if data.college else None,
        degree=data.degree.strip() if data.degree else None,
        department=data.department.strip() if data.department else None,
        graduation_year=data.graduation_year,
        skills=["Python", "React", "SQL"]  # Foundational starter skills
    )
    db.add(student_profile)
    db.commit()

    return _issue_token_response(new_user, db)


@router.post("/student/login")
def login_student(
    data: StudentLoginRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    normalized_email = data.email.lower().strip()
    user = db.query(User).filter(User.email == normalized_email).first()

    if not user or not user.hashed_password or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please check your credentials."
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is deactivated. Please contact support."
        )

    if user.role != UserRole.STUDENT and user.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account is registered as a Hiring Team member / Recruiter. Please sign in via the Hiring Team Portal."
        )

    return _issue_token_response(user, db)


# =========================================================================
# 2. RECRUITER AUTHENTICATION ENDPOINTS
# =========================================================================

@router.post("/recruiter/register", status_code=status.HTTP_201_CREATED)
def register_recruiter(
    data: RecruiterRegisterRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    normalized_email = data.work_email.lower().strip()

    existing_user = db.query(User).filter(User.email == normalized_email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this work email address already exists. Please sign in instead."
        )

    company_name = data.organization_name.strip()
    company = db.query(Company).filter(Company.name.ilike(company_name)).first()
    if not company:
        company = Company(
            id=uuid.uuid4(),
            name=company_name,
            website=data.organization_website.strip() if data.organization_website else None,
            industry=data.industry.strip() if data.industry else "Technology",
            company_size=data.company_size if data.company_size else "50-200",
            location=data.organization_location.strip() if data.organization_location else "Bangalore, India",
            description=data.organization_description.strip() if data.organization_description else None,
            is_verified=False
        )
        db.add(company)
        db.flush()

    new_user = User(
        email=normalized_email,
        full_name=data.full_name.strip(),
        hashed_password=hash_password(data.password),
        role=UserRole.RECRUITER,
        is_active=True,
        is_verified=False,
        email_verified=False
    )
    db.add(new_user)
    db.flush()

    membership = RecruiterCompanyMembership(
        id=uuid.uuid4(),
        user_id=new_user.id,
        company_id=company.id,
        role_in_company="owner"
    )
    db.add(membership)

    recruiter_profile = RecruiterProfile(
        user_id=new_user.id,
        company_id=company.id,
        full_name=data.full_name.strip(),
        work_email=normalized_email,
        job_title=data.job_title.strip(),
        organization_name=company.name,
        organization_website=company.website,
        phone=data.phone.strip() if data.phone else None,
        verification_status="pending"
    )
    db.add(recruiter_profile)
    db.commit()

    return _issue_token_response(new_user, db)


@router.post("/recruiter/login")
def login_recruiter(
    data: RecruiterLoginRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    normalized_email = data.work_email.lower().strip()
    user = db.query(User).filter(User.email == normalized_email).first()

    if not user or not user.hashed_password or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid work email or password. Please verify your credentials."
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is deactivated. Please contact your organization administrator."
        )

    if user.role != UserRole.RECRUITER and user.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account is registered as a Student. Please sign in via the Student Portal."
        )

    return _issue_token_response(user, db)


# =========================================================================
# 3. UNIVERSAL /api/auth/register & /api/auth/login ENDPOINTS
# =========================================================================

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_general(
    data: UserRegisterRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    if data.role == PublicRole.RECRUITER:
        return register_recruiter(
            RecruiterRegisterRequest(
                full_name=data.full_name,
                work_email=data.email,
                password=data.password,
                confirm_password=data.password,
                job_title=data.job_title or "Hiring Specialist",
                organization_name=data.organization_name or "Independent Recruiter",
                organization_website=data.organization_website,
            ),
            db
        )
    return register_student(
        StudentRegisterRequest(
            full_name=data.full_name,
            email=data.email,
            password=data.password,
            confirm_password=data.password
        ),
        db
    )


@router.post("/login")
def login_general(
    data: UserLoginRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    normalized_email = data.email.lower().strip()
    user = db.query(User).filter(User.email == normalized_email).first()

    if not user or not user.hashed_password or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is deactivated."
        )

    return _issue_token_response(user, db)


# =========================================================================
# 4. GOOGLE AUTHENTICATION & FIRST-TIME ROLE ONBOARDING
# =========================================================================

@router.post("/google")
def authenticate_google(
    payload: GoogleAuthRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    claims = verify_google_id_token(payload.id_token)
    if not claims:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Google ID token verification failed. The token is invalid or expired."
        )

    google_sub = claims["sub"]
    email = claims["email"]
    name = claims.get("name") or email.split("@")[0]
    picture = claims.get("picture")

    # Find existing account
    user = db.query(User).filter(
        (User.google_sub == google_sub) | (User.email == email)
    ).first()

    if user:
        if not user.google_sub:
            user.google_sub = google_sub
            user.email_verified = True
            if picture and not user.profile_picture:
                user.profile_picture = picture
            db.commit()

        # Enforce role boundaries
        intended_role = payload.intended_portal.lower().strip()
        if intended_role == "student" and user.role == UserRole.RECRUITER:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="This Google account is registered as a Hiring Team / Recruiter. Please sign in through the Hiring Team Portal."
            )
        elif intended_role == "recruiter" and user.role == UserRole.STUDENT:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="This Google account is registered as a Student. Please sign in through the Student Portal."
            )

        return _issue_token_response(user, db)

    # First-Time User: Check if portal was already explicitly selected
    intended_role = (payload.intended_portal or "select").lower().strip()
    if intended_role in ["student", "recruiter"]:
        chosen_role = UserRole.STUDENT if intended_role == "student" else UserRole.RECRUITER
        new_user = User(
            email=email,
            full_name=name,
            google_sub=google_sub,
            profile_picture=picture,
            hashed_password=None,
            role=chosen_role,
            is_active=True,
            is_verified=False,
            email_verified=True
        )
        db.add(new_user)
        db.flush()

        if chosen_role == UserRole.STUDENT:
            sp = StudentProfile(
                user_id=new_user.id,
                full_name=name,
                skills=["Python", "React", "PostgreSQL"]
            )
            db.add(sp)
        else:
            comp = Company(
                id=uuid.uuid4(),
                name=f"{name}'s Enterprise",
                industry="Technology",
                is_verified=False
            )
            db.add(comp)
            db.flush()
            mem = RecruiterCompanyMembership(
                id=uuid.uuid4(),
                user_id=new_user.id,
                company_id=comp.id,
                role_in_company="owner"
            )
            db.add(mem)
            rp = RecruiterProfile(
                user_id=new_user.id,
                company_id=comp.id,
                full_name=name,
                work_email=email,
                job_title="Talent Lead",
                organization_name=comp.name,
                verification_status="pending"
            )
            db.add(rp)

        db.commit()
        return _issue_token_response(new_user, db)

    # First-Time Generic Sign-In: Issue temporary onboarding token for role selection
    onboarding_token = create_google_onboarding_token(
        google_sub=google_sub,
        email=email,
        name=name,
        picture=picture
    )

    return {
        "success": True,
        "needs_onboarding": True,
        "onboarding_token": onboarding_token,
        "email": email,
        "name": name,
        "picture": picture,
        "message": "First-time Google user. Please complete role selection."
    }


@router.post("/google/onboard", status_code=status.HTTP_201_CREATED)
def complete_google_onboarding(
    payload: GoogleOnboardRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    verified_data = verify_google_onboarding_token(payload.onboarding_token)
    if not verified_data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Google onboarding token is invalid or has expired. Please sign in again with Google."
        )

    google_sub = verified_data["google_sub"]
    email = verified_data["email"].lower().strip()
    name = verified_data["name"]
    picture = verified_data.get("picture")

    # Double check duplicate
    existing = db.query(User).filter((User.google_sub == google_sub) | (User.email == email)).first()
    if existing:
        return _issue_token_response(existing, db)

    role = payload.role if payload.role in [UserRole.STUDENT, UserRole.RECRUITER] else UserRole.STUDENT

    new_user = User(
        email=email,
        full_name=name,
        google_sub=google_sub,
        profile_picture=picture,
        hashed_password=None,  # Google-authenticated account
        role=role,
        is_active=True,
        is_verified=False,
        email_verified=True
    )
    db.add(new_user)
    db.flush()

    if role == UserRole.STUDENT:
        student_profile = StudentProfile(
            user_id=new_user.id,
            full_name=name,
            college=payload.college.strip() if payload.college else None,
            degree=payload.degree.strip() if payload.degree else None,
            department=payload.department.strip() if payload.department else None,
            graduation_year=payload.graduation_year,
            skills=["Python", "React", "PostgreSQL"]
        )
        db.add(student_profile)
    else:
        org_name = (payload.organization_name or "TechCorp Enterprise").strip()
        company = db.query(Company).filter(Company.name.ilike(org_name)).first()
        if not company:
            company = Company(
                id=uuid.uuid4(),
                name=org_name,
                website=payload.organization_website,
                industry="Technology",
                is_verified=False
            )
            db.add(company)
            db.flush()

        membership = RecruiterCompanyMembership(
            id=uuid.uuid4(),
            user_id=new_user.id,
            company_id=company.id,
            role_in_company="owner"
        )
        db.add(membership)

        recruiter_profile = RecruiterProfile(
            user_id=new_user.id,
            company_id=company.id,
            full_name=name,
            work_email=email,
            job_title=payload.job_title or "Talent Acquisition",
            organization_name=company.name,
            organization_website=company.website,
            verification_status="pending"
        )
        db.add(recruiter_profile)

    db.commit()
    return _issue_token_response(new_user, db)


# =========================================================================
# 5. REFRESH TOKEN ROTATION & REVOCATION
# =========================================================================

@router.post("/refresh")
def refresh_access_token(
    payload: RefreshTokenRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    token_hash = hash_refresh_token(payload.refresh_token)
    record = db.query(RefreshToken).filter(RefreshToken.token_hash == token_hash).first()

    if not record or not record.is_valid():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid, revoked, or expired refresh token. Please sign in again."
        )

    # Revoke current refresh token (rotation policy)
    record.revoked_at = datetime.utcnow()

    user = db.query(User).filter(User.id == record.user_id).first()
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account is inactive or not found."
        )

    return _issue_token_response(user, db)


@router.post("/logout")
def logout(
    payload: Optional[RefreshTokenRequest] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    """Revoke refresh token and invalidate active session."""
    if payload and payload.refresh_token:
        token_hash = hash_refresh_token(payload.refresh_token)
        record = db.query(RefreshToken).filter(
            RefreshToken.token_hash == token_hash,
            RefreshToken.user_id == current_user.id
        ).first()
        if record:
            record.revoked_at = datetime.utcnow()
            db.commit()
    return {"message": "Successfully logged out."}


# =========================================================================
# 6. PASSWORD RECOVERY & RESET
# =========================================================================

@router.post("/forgot-password")
def forgot_password(
    payload: ForgotPasswordRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    email = payload.email.lower().strip()
    user = db.query(User).filter(User.email == email).first()

    # Create password reset token
    reset_token = create_password_reset_token(email) if user else None

    return {
        "message": "If an account exists with this email address, a password recovery token has been issued.",
        "reset_token": reset_token  # Returned directly for verification / testing
    }


@router.post("/reset-password")
def reset_password(
    payload: ResetPasswordRequest,
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    email = verify_password_reset_token(payload.token)
    if not email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password recovery token is invalid or has expired."
        )

    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User account not found."
        )

    user.hashed_password = hash_password(payload.new_password)
    db.commit()

    return {"message": "Password has been successfully updated. You may now sign in."}


# =========================================================================
# 7. CURRENT USER PROFILE
# =========================================================================

@router.get("/me")
def get_current_user_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
) -> Dict[str, Any]:
    profile_data = None
    if current_user.role == UserRole.STUDENT and current_user.student_profile:
        sp = current_user.student_profile
        profile_data = {
            "full_name": sp.full_name,
            "college": sp.college,
            "degree": sp.degree,
            "department": sp.department,
            "graduation_year": sp.graduation_year,
            "skills": sp.skills,
            "resume_url": sp.resume_url,
        }
    elif current_user.role == UserRole.RECRUITER and current_user.recruiter_profile:
        rp = current_user.recruiter_profile
        profile_data = {
            "job_title": rp.job_title,
            "organization_name": rp.organization_name,
            "organization_website": rp.organization_website,
            "verification_status": rp.verification_status,
        }

    user_dict: Dict[str, Any] = {
        "id": current_user.id,
        "email": current_user.email,
        "full_name": current_user.full_name,
        "role": current_user.role.value,
        "profile_picture": current_user.profile_picture,
        "is_verified": current_user.is_verified,
        "email_verified": current_user.email_verified,
        "profile": profile_data
    }
    if current_user.role == UserRole.RECRUITER and current_user.recruiter_profile:
        user_dict["organization_name"] = current_user.recruiter_profile.organization_name
        user_dict["job_title"] = current_user.recruiter_profile.job_title

    return {
        "success": True,
        "user": user_dict,
        **user_dict
    }
