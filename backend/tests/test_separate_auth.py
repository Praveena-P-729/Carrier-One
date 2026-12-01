import pytest
import uuid
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_student_separate_auth_lifecycle():
    suffix = uuid.uuid4().hex[:8]
    email = f"student.{suffix}@university.edu"
    password = "StudentPass#2026"

    # 1. Password mismatch validation
    mismatch_resp = client.post("/api/v1/auth/student/register", json={
        "full_name": "Rohan Verma",
        "email": email,
        "password": password,
        "confirm_password": "DifferentPassword123!",
        "college": "NIT Trichy"
    })
    assert mismatch_resp.status_code == 422

    # 2. Student register
    reg_resp = client.post("/api/v1/auth/student/register", json={
        "full_name": "Rohan Verma",
        "email": email,
        "password": password,
        "confirm_password": password,
        "college": "NIT Trichy",
        "degree": "B.Tech",
        "department": "Computer Science",
        "graduation_year": 2026
    })
    assert reg_resp.status_code == 201
    data = reg_resp.json()
    assert data["success"] is True
    assert data["user"]["role"] == "student"
    assert data["user"]["full_name"] == "Rohan Verma"
    student_token = data["access_token"]

    # 3. Duplicate email check
    dup_resp = client.post("/api/v1/auth/student/register", json={
        "full_name": "Rohan Duplicate",
        "email": email,
        "password": password,
        "confirm_password": password
    })
    assert dup_resp.status_code == 400
    assert "already exists" in dup_resp.json()["detail"]

    # 4. Student login
    login_resp = client.post("/api/v1/auth/student/login", json={
        "email": email,
        "password": password,
        "remember_me": True
    })
    assert login_resp.status_code == 200
    assert login_resp.json()["user"]["role"] == "student"

    # 5. Student trying to login on recruiter portal is REJECTED with 403
    cross_login = client.post("/api/v1/auth/recruiter/login", json={
        "work_email": email,
        "password": password
    })
    assert cross_login.status_code == 403
    assert "registered as a Student" in cross_login.json()["detail"]


def test_recruiter_separate_auth_lifecycle():
    suffix = uuid.uuid4().hex[:8]
    work_email = f"hiring.{suffix}@innovate.io"
    password = "RecruiterPass#2026"
    org_name = f"Innovate Solutions {suffix}"

    # 1. Recruiter register
    reg_resp = client.post("/api/v1/auth/recruiter/register", json={
        "full_name": "Ananya Roy",
        "work_email": work_email,
        "password": password,
        "confirm_password": password,
        "job_title": "Director of Engineering Talent",
        "phone": "+91 99887 76655",
        "organization_name": org_name,
        "organization_website": "https://innovate.io",
        "industry": "Information Technology",
        "company_size": "51-200 employees",
        "organization_location": "Bengaluru, India",
        "organization_description": "Building cloud infrastructure."
    })
    assert reg_resp.status_code == 201
    r_data = reg_resp.json()
    assert r_data["success"] is True
    assert r_data["user"]["role"] == "recruiter"
    assert r_data["user"]["organization_name"] == org_name
    recruiter_token = r_data["access_token"]

    # 2. Recruiter login
    login_resp = client.post("/api/v1/auth/recruiter/login", json={
        "work_email": work_email,
        "password": password
    })
    assert login_resp.status_code == 200
    assert login_resp.json()["user"]["role"] == "recruiter"

    # 3. Recruiter trying to login on student portal is REJECTED with 403
    cross_login = client.post("/api/v1/auth/student/login", json={
        "email": work_email,
        "password": password
    })
    assert cross_login.status_code == 403
    assert "registered as a Hiring Team member" in cross_login.json()["detail"]

    # 4. Verify /companies/my-company endpoint
    headers = {"Authorization": f"Bearer {recruiter_token}"}
    comp_resp = client.get("/api/v1/companies/my-company", headers=headers)
    assert comp_resp.status_code == 200
    comp_data = comp_resp.json()["company"]
    assert comp_data["name"] == org_name
    assert comp_data["industry"] == "Information Technology"
    assert len(comp_data["team_members"]) >= 1


def test_google_auth_and_portal_isolation():
    suffix = uuid.uuid4().hex[:8]
    google_email = f"google.user.{suffix}@gmail.com"
    token = f"demo-google-token:{google_email}:Google Student User:sub_student_{suffix}"

    # 1. Google sign-in on student portal
    g_resp = client.post("/api/v1/auth/google", json={
        "id_token": token,
        "intended_portal": "student"
    })
    assert g_resp.status_code == 200
    data = g_resp.json()
    assert data["user"]["role"] == "student"
    assert data["user"]["email"] == google_email

    # 2. Same Google account trying to login on recruiter portal is REJECTED
    g_mismatch = client.post("/api/v1/auth/google", json={
        "id_token": token,
        "intended_portal": "recruiter"
    })
    assert g_mismatch.status_code == 403
    assert "registered as a Student" in g_mismatch.json()["detail"]
