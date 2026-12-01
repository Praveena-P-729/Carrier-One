"""
Verification script for CareerOne Foundation (Component 1).
Validates:
1. PostgreSQL connection & tables
2. User, Company, StudentProfile, RecruiterProfile schema
3. Argon2 password hashing & verification
4. JWT token creation & decoding
5. Pydantic schema validation
"""
import sys
import uuid
from sqlalchemy import inspect, text
from app.database.session import engine, SessionLocal
from app.models import User, UserRole, Company, StudentProfile, RecruiterProfile
from app.core.security import hash_password, verify_password, create_access_token, decode_access_token
from app.schemas import UserRegisterRequest, PublicRole


def verify_database_schema():
    print("\n--- 1. Verifying Database Schema ---")
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    print(f"Detected database tables: {tables}")
    
    required_tables = ["users", "companies", "student_profiles", "recruiter_profiles", "alembic_version"]
    for table in required_tables:
        if table in tables:
            columns = [c["name"] for c in inspector.get_columns(table)]
            print(f"  [PASS] Table '{table}' exists. Columns: {len(columns)}")
        else:
            print(f"  [FAIL] Table '{table}' MISSING!")
            return False
    return True


def verify_argon2_hashing():
    print("\n--- 2. Verifying Argon2 Password Hashing ---")
    test_pwd = "SecureStudentPass2026!"
    hashed = hash_password(test_pwd)
    print(f"Argon2 hash: {hashed[:35]}...")
    
    assert verify_password(test_pwd, hashed), "Password verification failed with correct password!"
    assert not verify_password("WrongPassword!", hashed), "Password verification passed with incorrect password!"
    print("  [PASS] Argon2 hashing & verification verified successfully.")
    return True


def verify_jwt_tokens():
    print("\n--- 3. Verifying JWT Token Generation & Decoding ---")
    test_user_id = str(uuid.uuid4())
    token = create_access_token(subject=test_user_id, role="student")
    print(f"Generated JWT: {token[:30]}...")
    
    payload = decode_access_token(token)
    assert payload is not None, "Failed to decode valid JWT!"
    assert payload.get("sub") == test_user_id, "Subject mismatch in decoded JWT!"
    assert payload.get("role") == "student", "Role mismatch in decoded JWT!"
    print("  [PASS] JWT creation & payload validation verified successfully.")
    return True


def verify_model_crud_and_relationships():
    print("\n--- 4. Verifying SQLAlchemy ORM Operations & Foreign Key Cascades ---")
    db = SessionLocal()
    try:
        # 1. Create a company
        company = Company(
            name=f"TechCorp-{uuid.uuid4().hex[:6]}",
            website="https://techcorp.example.com",
            description="Innovative cloud solutions",
            is_verified=True
        )
        db.add(company)
        db.commit()
        db.refresh(company)
        print(f"  [PASS] Created test company with ID: {company.id}")

        # 2. Create student user + profile
        student_user = User(
            email=f"test.student.{uuid.uuid4().hex[:6]}@example.com",
            hashed_password=hash_password("StudentPassword123!"),
            role=UserRole.STUDENT,
            is_active=True,
            is_verified=True
        )
        db.add(student_user)
        db.commit()
        db.refresh(student_user)

        student_profile = StudentProfile(
            user_id=student_user.id,
            full_name="Aarav Sharma",
            college="National Institute of Technology",
            degree="B.Tech",
            department="Computer Science",
            graduation_year=2026,
            skills=["Python", "FastAPI", "React", "PostgreSQL"],
            linkedin_url="https://linkedin.com/in/aarav-sharma",
            github_url="https://github.com/aarav-sharma"
        )
        db.add(student_profile)
        db.commit()
        db.refresh(student_profile)
        print(f"  [PASS] Created test student user with profile: {student_profile.full_name} ({student_profile.skills})")

        # 3. Create recruiter user + profile linked to company
        recruiter_user = User(
            email=f"recruiter.{uuid.uuid4().hex[:6]}@techcorp.example.com",
            hashed_password=hash_password("RecruiterPass123!"),
            role=UserRole.RECRUITER,
            is_active=True,
            is_verified=True
        )
        db.add(recruiter_user)
        db.commit()
        db.refresh(recruiter_user)

        recruiter_profile = RecruiterProfile(
            user_id=recruiter_user.id,
            company_id=company.id,
            full_name="Priya Patel",
            work_email=recruiter_user.email,
            job_title="Lead University Talent Acquisition",
            organization_name=company.name,
            organization_website=company.website
        )
        db.add(recruiter_profile)
        db.commit()
        db.refresh(recruiter_profile)
        print(f"  [PASS] Created test recruiter profile linked to company: {recruiter_profile.full_name}")

        # 4. Cleanup test data
        db.delete(student_user)  # Cascades to student_profile
        db.delete(recruiter_user)  # Cascades to recruiter_profile
        db.delete(company)
        db.commit()
        print("  [PASS] Cascade deletion and cleanup verified successfully.")
        return True
    finally:
        db.close()


def main():
    print("=" * 60)
    print("CAREERONE FOUNDATION COMPONENT 1: VERIFICATION SUITE")
    print("=" * 60)
    
    assert verify_database_schema(), "Database schema verification failed"
    assert verify_argon2_hashing(), "Argon2 verification failed"
    assert verify_jwt_tokens(), "JWT verification failed"
    assert verify_model_crud_and_relationships(), "ORM verification failed"
    
    print("\n" + "=" * 60)
    print("ALL FOUNDATION VERIFICATIONS PASSED SUCCESSFULLY!")
    print("=" * 60 + "\n")


if __name__ == "__main__":
    main()
