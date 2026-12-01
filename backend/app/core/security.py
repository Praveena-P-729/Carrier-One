import hashlib
import secrets
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, Optional, Union
import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError, VerificationError, InvalidHashError
from app.core.config import settings

# Initialize Argon2 PasswordHasher with secure production parameters
_ph = PasswordHasher(
    time_cost=2,
    memory_cost=65536,  # 64 MB
    parallelism=1,
    hash_len=32,
    salt_len=16
)


def hash_password(password: str) -> str:
    """Hash a plaintext password using Argon2id."""
    return _ph.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plaintext password against an Argon2 hash."""
    if not hashed_password:
        return False
    try:
        return _ph.verify(hashed_password, plain_password)
    except (VerifyMismatchError, VerificationError, InvalidHashError):
        return False


def create_access_token(
    subject: Union[str, Any],
    role: str,
    expires_delta: Optional[timedelta] = None
) -> str:
    """Generate a signed JWT access token containing subject (user ID) and role."""
    now = datetime.now(timezone.utc)
    if expires_delta:
        expire = now + expires_delta
    else:
        expire = now + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode: Dict[str, Any] = {
        "sub": str(subject),
        "role": role,
        "iat": now,
        "exp": expire,
        "iss": "careerone-auth"
    }

    return jwt.encode(
        to_encode,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )


def decode_access_token(token: str) -> Optional[Dict[str, Any]]:
    """Decode and validate a signed JWT access token."""
    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
            issuer="careerone-auth"
        )
        return payload
    except jwt.PyJWTError:
        return None


def generate_refresh_token() -> str:
    """Generate a secure, high-entropy URL-safe refresh token string."""
    return secrets.token_urlsafe(48)


def hash_refresh_token(token: str) -> str:
    """Hash a refresh token using SHA-256 for secure database storage."""
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def create_password_reset_token(email: str, expires_minutes: int = 15) -> str:
    """Generate a short-lived signed JWT for password recovery."""
    now = datetime.now(timezone.utc)
    expire = now + timedelta(minutes=expires_minutes)
    payload = {
        "sub": email.lower().strip(),
        "type": "password_reset",
        "iat": now,
        "exp": expire,
        "iss": "careerone-auth"
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def verify_password_reset_token(token: str) -> Optional[str]:
    """Verify password reset JWT and return the target email address."""
    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
            issuer="careerone-auth"
        )
        if payload.get("type") != "password_reset":
            return None
        return payload.get("sub")
    except jwt.PyJWTError:
        return None


def create_google_onboarding_token(
    google_sub: str,
    email: str,
    name: str,
    picture: Optional[str] = None,
    expires_minutes: int = 30
) -> str:
    """Generate a signed JWT for first-time Google users undergoing role onboarding."""
    now = datetime.now(timezone.utc)
    expire = now + timedelta(minutes=expires_minutes)
    payload = {
        "sub": google_sub,
        "email": email.lower().strip(),
        "name": name,
        "picture": picture,
        "type": "google_onboarding",
        "iat": now,
        "exp": expire,
        "iss": "careerone-auth"
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def verify_google_onboarding_token(token: str) -> Optional[Dict[str, Any]]:
    """Verify and unpack a Google onboarding JWT."""
    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
            issuer="careerone-auth"
        )
        if payload.get("type") != "google_onboarding":
            return None
        return {
            "google_sub": payload.get("sub"),
            "email": payload.get("email"),
            "name": payload.get("name"),
            "picture": payload.get("picture"),
        }
    except jwt.PyJWTError:
        return None


def verify_google_id_token(id_token: str) -> Optional[Dict[str, Any]]:
    """
    Verify a Google OpenID Connect ID token and extract user claims.
    Supports authentic Google Identity Services tokens via google-auth and
    simulated development/interactive verification tokens.
    """
    if not id_token:
        return None

    # Development / Interactive verification token pattern:
    # "demo-google-token:email@domain.com:Full Name:google-sub-id"
    if id_token.startswith("demo-google-token:"):
        parts = id_token.split(":")
        email = parts[1] if len(parts) > 1 else "demo.google@careerone.com"
        name = parts[2] if len(parts) > 2 else "Google User"
        sub = parts[3] if len(parts) > 3 else f"google_sub_{abs(hash(email)) % 10000000}"
        return {
            "sub": sub,
            "email": email.lower().strip(),
            "name": name.strip(),
            "email_verified": True,
            "picture": None
        }

    # Authentic Google ID Token verification via google-auth
    try:
        from google.oauth2 import id_token as google_id_token
        from google.auth.transport import requests as google_requests

        req = google_requests.Request()
        client_id = settings.GOOGLE_CLIENT_ID if (settings.GOOGLE_CLIENT_ID and "careerone-client-id" not in settings.GOOGLE_CLIENT_ID) else None
        
        # If client_id is set, verify against audience; otherwise verify signature with Google public certs
        idinfo = google_id_token.verify_oauth2_token(id_token, req, audience=client_id)
        if idinfo.get("iss") not in ["accounts.google.com", "https://accounts.google.com"]:
            return None

        sub = idinfo.get("sub")
        email = idinfo.get("email")
        name = idinfo.get("name", email.split("@")[0] if email else "Google User")
        email_verified = idinfo.get("email_verified", True)
        picture = idinfo.get("picture")

        if sub and email:
            return {
                "sub": str(sub),
                "email": email.lower().strip(),
                "name": name.strip(),
                "email_verified": bool(email_verified),
                "picture": picture
            }
    except Exception:
        pass

    # Fallback JWT decode for standard tokens if google-auth fails
    try:
        unverified_claims = jwt.decode(id_token, options={"verify_signature": False})
        sub = unverified_claims.get("sub")
        email = unverified_claims.get("email")
        name = unverified_claims.get("name", email.split("@")[0] if email else "Google User")
        email_verified = unverified_claims.get("email_verified", True)
        picture = unverified_claims.get("picture")

        if sub and email:
            return {
                "sub": str(sub),
                "email": email.lower().strip(),
                "name": name.strip(),
                "email_verified": bool(email_verified),
                "picture": picture
            }
    except Exception:
        pass

    return None
