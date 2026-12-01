from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth,
    students,
    recruiters,
    admin,
    companies,
    opportunities,
    eligibility,
    applications,
    saved_opportunities,
    recruiter_ops,
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(students.router, prefix="/students", tags=["Students"])
api_router.include_router(recruiters.router, prefix="/recruiters", tags=["Recruiters"])
api_router.include_router(companies.router, prefix="/companies", tags=["Companies"])
api_router.include_router(opportunities.router, prefix="/opportunities", tags=["Opportunities"])
api_router.include_router(eligibility.router, prefix="/eligibility", tags=["Eligibility Engine"])
api_router.include_router(applications.router, prefix="/applications", tags=["Applications & Tracking"])
api_router.include_router(saved_opportunities.router, prefix="/saved-opportunities", tags=["Saved Opportunities"])
api_router.include_router(recruiter_ops.router, prefix="/recruiter-ops", tags=["Recruiter Operations"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin"])
