from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app.core.config import settings
from app.database.session import SessionLocal, engine
from app.api.v1.api import api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: ensure database connectivity
    try:
        with SessionLocal() as db:
            db.execute(text("SELECT 1"))
    except Exception as e:
        print(f"[ERROR] Database connection failed at startup: {e}")
    yield
    # Shutdown
    engine.dispose()


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.PROJECT_VERSION,
    description="CareerOne – One Platform. Every Career Opportunity. Unified career opportunity & progress management backend.",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware configuration
cors_origins = list(
    dict.fromkeys(
        [
            *settings.ALLOWED_ORIGINS,
            "https://carrier1.web.app",
            "https://carrier1.firebaseapp.com",
        ]
    )
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["System"])
def root():
    """Root endpoint providing system metadata."""
    return {
        "name": settings.PROJECT_NAME,
        "tagline": "One Platform. Every Career Opportunity.",
        "version": settings.PROJECT_VERSION,
        "status": "online",
        "documentation": "/docs",
        "api_v1": settings.API_V1_STR
    }


@app.get("/health", tags=["System"])
def health_check():
    """Health check endpoint validating service and database connectivity."""
    db_status = "connected"
    try:
        with SessionLocal() as db:
            db.execute(text("SELECT 1"))
    except Exception as e:
        db_status = f"unhealthy: {str(e)}"
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={
                "status": "degraded",
                "database": db_status,
                "version": settings.PROJECT_VERSION
            }
        )

    return {
        "status": "healthy",
        "database": db_status,
        "version": settings.PROJECT_VERSION
    }


# Include v1 router and /api alias router
app.include_router(api_router, prefix=settings.API_V1_STR)
app.include_router(api_router, prefix="/api")
