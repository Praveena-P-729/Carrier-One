import uuid
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database.session import SessionLocal
from app.models.opportunity import Opportunity

client = TestClient(app)


def test_student_auth_and_refresh_token_lifecycle():
    unique_suffix = uuid.uuid4().hex[:8]
    email = f"student.{unique_suffix}@university.edu"
    password = "Password@12345"

    # 1. Register student
    reg_res = client.post(
        "/api/auth/student/register",
        json={
            "full_name": "Test Student",
            "email": email,
            "password": password,
            "confirm_password": password,
            "college": "NIT Warangal",
            "degree": "B.Tech",
            "department": "Computer Science",
            "graduation_year": 2026,
            "terms_consent": True,
        }
    )
    assert reg_res.status_code == 201, reg_res.text
    data = reg_res.json()
    assert "access_token" in data
    assert "refresh_token" in data
    refresh_token = data["refresh_token"]

    # 2. Test Refresh Token Rotation
    refresh_res = client.post(
        "/api/auth/refresh",
        json={"refresh_token": refresh_token}
    )
    assert refresh_res.status_code == 200, refresh_res.text
    new_data = refresh_res.json()
    assert "access_token" in new_data
    assert "refresh_token" in new_data
    new_refresh_token = new_data["refresh_token"]
    assert new_refresh_token != refresh_token

    # 3. Old refresh token should now be rejected (revoked by rotation)
    old_res = client.post(
        "/api/auth/refresh",
        json={"refresh_token": refresh_token}
    )
    assert old_res.status_code == 401


def test_password_recovery_lifecycle():
    unique_suffix = uuid.uuid4().hex[:8]
    email = f"user.{unique_suffix}@careerone.edu"
    initial_pwd = "Original@Password1"
    new_pwd = "Updated@Password2"

    # Register
    reg_res = client.post(
        "/api/auth/student/register",
        json={
            "full_name": "Recovery User",
            "email": email,
            "password": initial_pwd,
            "confirm_password": initial_pwd,
        }
    )
    assert reg_res.status_code == 201

    # Request forgot password
    forgot_res = client.post(
        "/api/auth/forgot-password",
        json={"email": email}
    )
    assert forgot_res.status_code == 200
    reset_token = forgot_res.json().get("reset_token")
    assert reset_token is not None

    # Reset password
    reset_res = client.post(
        "/api/auth/reset-password",
        json={
            "token": reset_token,
            "new_password": new_pwd,
            "confirm_password": new_pwd
        }
    )
    assert reset_res.status_code == 200

    # Old password fails
    fail_login = client.post(
        "/api/auth/student/login",
        json={"email": email, "password": initial_pwd}
    )
    assert fail_login.status_code == 401

    # New password succeeds
    success_login = client.post(
        "/api/auth/student/login",
        json={"email": email, "password": new_pwd}
    )
    assert success_login.status_code == 200


def test_google_first_time_onboarding_workflow():
    unique_suffix = uuid.uuid4().hex[:8]
    google_email = f"google.new.{unique_suffix}@gmail.com"
    simulated_token = f"demo-google-token:{google_email}:Google Candidate:sub_google_{unique_suffix}"

    # First-time Google user triggers onboarding
    init_res = client.post(
        "/api/auth/google",
        json={
            "id_token": simulated_token,
            "intended_portal": "select"
        }
    )
    assert init_res.status_code == 200
    init_data = init_res.json()
    assert init_data.get("needs_onboarding") is True
    onboarding_token = init_data.get("onboarding_token")
    assert onboarding_token is not None

    # Complete onboarding as student
    onboard_res = client.post(
        "/api/auth/google/onboard",
        json={
            "onboarding_token": onboarding_token,
            "role": "student",
            "college": "IIT Delhi",
            "degree": "B.Tech",
            "department": "Computer Science",
            "graduation_year": 2026
        }
    )
    assert onboard_res.status_code == 201
    auth_data = onboard_res.json()
    assert "access_token" in auth_data
    assert auth_data["user"]["role"] == "student"


def test_opportunities_and_deterministic_eligibility():
    # 1. Fetch opportunities
    opps_res = client.get("/api/opportunities?limit=5")
    assert opps_res.status_code == 200
    data = opps_res.json()
    assert "items" in data
    assert len(data["items"]) > 0
    first_opp = data["items"][0]
    opp_id = first_opp["id"]

    # 2. Register a student with matching skills
    unique_suffix = uuid.uuid4().hex[:8]
    student_email = f"aarav.{unique_suffix}@nitw.edu"
    reg = client.post(
        "/api/auth/student/register",
        json={
            "full_name": "Aarav Candidate",
            "email": student_email,
            "password": "Password@123",
            "confirm_password": "Password@123",
            "college": "NIT Warangal",
            "degree": "B.Tech",
            "department": "Computer Science",
            "graduation_year": 2026,
        }
    )
    token = reg.json()["access_token"]

    # 3. Check Eligibility
    elig_res = client.get(
        f"/api/eligibility/check/{opp_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert elig_res.status_code == 200
    elig_data = elig_res.json()
    assert elig_data["status"] in ["ELIGIBLE", "PARTIALLY_ELIGIBLE", "NOT_ELIGIBLE", "INSUFFICIENT_INFORMATION"]
    assert "criteria" in elig_data
    assert len(elig_data["criteria"]) > 0

    # 4. Save Opportunity
    save_res = client.post(
        f"/api/saved-opportunities/{opp_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert save_res.status_code in [200, 201]

    # 5. Apply to Opportunity
    apply_res = client.post(
        "/api/applications",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "opportunity_id": opp_id,
            "notes": "Eager to join the engineering team.",
            "is_external": "no"
        }
    )
    assert apply_res.status_code == 201
    app_data = apply_res.json()
    assert app_data["status"] == "applied"

    # 6. Duplicate apply should be rejected with 400
    dup_res = client.post(
        "/api/applications",
        headers={"Authorization": f"Bearer {token}"},
        json={"opportunity_id": opp_id}
    )
    assert dup_res.status_code == 400
