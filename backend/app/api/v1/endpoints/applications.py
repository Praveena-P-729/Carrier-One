import uuid
from datetime import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from app.database.session import get_db
from app.api.deps import get_current_user
from app.models.user import User, UserRole
from app.models.opportunity import Opportunity
from app.models.application import Application, ApplicationStatus, ApplicationStatusHistory
from app.schemas.application import (
    ApplicationCreateRequest,
    ApplicationUpdateRequest,
    ApplicationResponse,
    ApplicationMetricsResponse,
)

router = APIRouter()


@router.post("", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
def apply_to_opportunity(
    payload: ApplicationCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Submit an application to an opportunity or record an external application.
    Enforces duplicate application prevention.
    """
    opportunity = db.query(Opportunity).filter(Opportunity.id == payload.opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity not found."
        )

    # Check for existing application
    existing = db.query(Application).filter(
        Application.student_id == current_user.id,
        Application.opportunity_id == payload.opportunity_id
    ).first()

    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"You have already submitted an application for '{opportunity.title}'. Current status: {existing.status.value.upper()}."
        )

    # Create application record
    application = Application(
        id=uuid.uuid4(),
        student_id=current_user.id,
        opportunity_id=payload.opportunity_id,
        status=ApplicationStatus.APPLIED,
        resume_url=payload.resume_url,
        notes=payload.notes,
        is_external=payload.is_external or "no",
        application_date=datetime.utcnow()
    )
    db.add(application)
    db.flush()

    # Initial status history record
    history = ApplicationStatusHistory(
        id=uuid.uuid4(),
        application_id=application.id,
        previous_status=None,
        new_status=ApplicationStatus.APPLIED.value,
        comment="Application officially registered on CareerOne." if payload.is_external != "yes" else "External application recorded by candidate."
    )
    db.add(history)
    db.commit()

    return db.query(Application).options(
        joinedload(Application.opportunity).joinedload(Opportunity.company),
        joinedload(Application.status_history)
    ).filter(Application.id == application.id).first()


@router.get("/my-applications", response_model=List[ApplicationResponse])
def get_my_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Retrieve all applications submitted or tracked by the current student.
    """
    return (
        db.query(Application)
        .options(
            joinedload(Application.opportunity).joinedload(Opportunity.company),
            joinedload(Application.status_history)
        )
        .filter(Application.student_id == current_user.id)
        .order_by(Application.created_at.desc())
        .all()
    )


@router.get("/metrics", response_model=ApplicationMetricsResponse)
def get_application_metrics(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Compute application funnel statistics (total, interviews, offers, selection rate).
    """
    apps = db.query(Application).filter(Application.student_id == current_user.id).all()
    total = len(apps)
    interviews = sum(1 for a in apps if a.status in [ApplicationStatus.INTERVIEW, ApplicationStatus.ASSESSMENT])
    offers = sum(1 for a in apps if a.status == ApplicationStatus.SELECTED)
    rejections = sum(1 for a in apps if a.status == ApplicationStatus.REJECTED)
    active = sum(1 for a in apps if a.status not in [ApplicationStatus.SELECTED, ApplicationStatus.REJECTED, ApplicationStatus.WITHDRAWN])

    selection_rate = round((offers / total * 100), 1) if total > 0 else 0.0

    return ApplicationMetricsResponse(
        total_applications=total,
        active_applications=active,
        interviews=interviews,
        offers=offers,
        rejections=rejections,
        selection_rate_percent=selection_rate
    )


@router.patch("/{application_id}", response_model=ApplicationResponse)
def update_application(
    application_id: uuid.UUID,
    payload: ApplicationUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update application status or student personal tracking notes.
    """
    app_record = db.query(Application).filter(Application.id == application_id).first()
    if not app_record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found."
        )

    # Authorization check
    if current_user.role == UserRole.STUDENT and app_record.student_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized to modify this application."
        )

    prev_status = app_record.status.value
    if payload.status and payload.status != app_record.status:
        app_record.status = payload.status
        # Log history
        history = ApplicationStatusHistory(
            id=uuid.uuid4(),
            application_id=app_record.id,
            previous_status=prev_status,
            new_status=payload.status.value,
            comment=payload.comment or f"Status updated to {payload.status.value}."
        )
        db.add(history)

    if payload.notes is not None:
        app_record.notes = payload.notes

    db.commit()

    return db.query(Application).options(
        joinedload(Application.opportunity).joinedload(Opportunity.company),
        joinedload(Application.status_history)
    ).filter(Application.id == app_record.id).first()
