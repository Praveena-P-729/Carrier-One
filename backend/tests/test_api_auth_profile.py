import pytest
import uuid
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_student_registration_and_login_workflow():
    unique_suffix = uuid.uuid4().hex[:8]
    student_email = f"student.{unique_suffix}@example.edu"
    student_password = "SecureStudent#2026"

    # 1. Register student
    reg_response = client.post("/api/v1/auth/register", json={
        "email": student_email,
        "password": student_password,
        "role": "student",
        "full_name": "Kavya Menon"
    })
    assert reg_response.status_code == 201
    reg_data = reg_response.json()
    assert reg_data["success"] is True
    assert "access_token" in reg_data
    assert reg_data["user"]["role"] == "student"

    # 2. Duplicate registration should be rejected
    dup_response = client.post("/api/v1/auth/register", json={
        "email": student_email,
        "password": "AnotherPassword123!",
        "role": "student",
        "full_name": "Clone User"
    })
    assert dup_response.status_code == 400
    assert "already exists" in dup_response.json()["detail"]

    # 3. Login with invalid password fails
    bad_login = client.post("/api/v1/auth/login", json={
        "email": student_email,
        "password": "WrongPassword999!"
    })
    assert bad_login.status_code == 401

    # 4. Login with correct password succeeds
    login_response = client.post("/api/v1/auth/login", json={
        "email": student_email,
        "password": student_password
    })
    assert login_response.status_code == 200
    login_data = login_response.json()
    token = login_data["access_token"]
    assert token is not None

    headers = {"Authorization": f"Bearer {token}"}

    # 5. Get current authenticated user
    me_response = client.get("/api/v1/auth/me", headers=headers)
    assert me_response.status_code == 200
    me_data = me_response.json()
    assert me_data["user"]["email"] == student_email
    assert me_data["user"]["profile"]["full_name"] == "Kavya Menon"

    # 6. Update student profile
    update_response = client.put("/api/v1/students/profile", headers=headers, json={
        "college": "IIT Madras",
        "degree": "B.Tech",
        "department": "Computer Science",
        "graduation_year": 2026,
        "location": "Chennai, India",
        "skills": ["Python", "FastAPI", "React", "PostgreSQL", "Docker"],
        "linkedin_url": "https://linkedin.com/in/kavyamenon",
        "professional_summary": "Aspiring Full Stack Engineer passionate about cloud computing."
    })
    assert update_response.status_code == 200
    updated_data = update_response.json()
    assert updated_data["profile"]["college"] == "IIT Madras"
    assert "Docker" in updated_data["profile"]["skills"]

    # 7. Student profile persists across requests
    profile_response = client.get("/api/v1/students/profile", headers=headers)
    assert profile_response.status_code == 200
    p = profile_response.json()["profile"]
    assert p["college"] == "IIT Madras"
    assert p["graduation_year"] == 2026

    # 8. Student CANNOT access recruiter profile
    recruiter_access = client.get("/api/v1/recruiters/profile", headers=headers)
    assert recruiter_access.status_code == 403


def test_recruiter_workflow_and_rbac():
    unique_suffix = uuid.uuid4().hex[:8]
    recruiter_email = f"recruiter.{unique_suffix}@techcorp.com"
    recruiter_password = "RecruiterSecret#2026"

    # 1. Register recruiter
    reg_response = client.post("/api/v1/auth/register", json={
        "email": recruiter_email,
        "password": recruiter_password,
        "role": "recruiter",
        "full_name": "Vikram Sethi",
        "organization_name": "TechCorp Innovations",
        "job_title": "Head of University Hiring",
        "organization_website": "https://techcorp.example.com"
    })
    assert reg_response.status_code == 201
    token = reg_response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Get recruiter profile
    recruiter_profile = client.get("/api/v1/recruiters/profile", headers=headers)
    assert recruiter_profile.status_code == 200
    r_data = recruiter_profile.json()["profile"]
    assert r_data["organization_name"] == "TechCorp Innovations"
    assert r_data["job_title"] == "Head of University Hiring"

    # 3. Update recruiter profile
    update_recruiter = client.put("/api/v1/recruiters/profile", headers=headers, json={
        "job_title": "VP of Talent Acquisition",
        "phone": "+91 98765 43210"
    })
    assert update_recruiter.status_code == 200
    assert update_recruiter.json()["profile"]["job_title"] == "VP of Talent Acquisition"

    # 4. Recruiter CANNOT access student profile
    student_access = client.get("/api/v1/students/profile", headers=headers)
    assert student_access.status_code == 403

    # 5. Recruiter CANNOT access admin stats
    admin_access = client.get("/api/v1/admin/stats", headers=headers)
    assert admin_access.status_code == 403
