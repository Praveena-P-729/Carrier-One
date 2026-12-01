from app.schemas.response import ApiResponse, ApiErrorResponse, ErrorDetail
from app.schemas.token import Token, TokenPayload
from app.schemas.user import (
    PublicRole,
    UserRoleSchema,
    UserBase,
    UserRegisterRequest,
    UserLoginRequest,
    UserResponse,
)
from app.schemas.auth import (
    StudentRegisterRequest,
    StudentLoginRequest,
    RecruiterRegisterRequest,
    RecruiterLoginRequest,
    GoogleAuthRequest,
)
from app.schemas.student import (
    StudentProfileBase,
    StudentProfileCreate,
    StudentProfileUpdate,
    StudentProfileResponse,
)
from app.schemas.recruiter import (
    CompanyBase,
    CompanyCreate,
    CompanyUpdate,
    CompanyResponse,
    RecruiterProfileBase,
    RecruiterProfileCreate,
    RecruiterProfileUpdate,
    RecruiterProfileResponse,
)

__all__ = [
    "ApiResponse",
    "ApiErrorResponse",
    "ErrorDetail",
    "Token",
    "TokenPayload",
    "PublicRole",
    "UserRoleSchema",
    "UserBase",
    "UserRegisterRequest",
    "UserLoginRequest",
    "UserResponse",
    "StudentRegisterRequest",
    "StudentLoginRequest",
    "RecruiterRegisterRequest",
    "RecruiterLoginRequest",
    "GoogleAuthRequest",
    "StudentProfileBase",
    "StudentProfileCreate",
    "StudentProfileUpdate",
    "StudentProfileResponse",
    "CompanyBase",
    "CompanyCreate",
    "CompanyUpdate",
    "CompanyResponse",
    "RecruiterProfileBase",
    "RecruiterProfileCreate",
    "RecruiterProfileUpdate",
    "RecruiterProfileResponse",
]
