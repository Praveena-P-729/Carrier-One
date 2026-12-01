# CareerOne – Separate Student & Hiring Team Authentication System
### *One Platform. Every Career Opportunity.*

CareerOne is a unified career opportunity and progress management platform. It features two distinct, role-dedicated authentication and onboarding experiences connecting to one unified FastAPI backend and PostgreSQL database:

1. **Student / Job Seeker Portal** (`/student/login`, `/student/register`, `/student/dashboard`)
2. **Hiring Team / Employer Portal** (`/recruiter/login`, `/recruiter/register`, `/recruiter/dashboard`)
3. **Portal Selection Landing** (`/portal-select`, `/login`, `/register`)

---

## 1. System Architecture & Dual Portal Design

```mermaid
flowchart TD
    Landing["Portal Selection Landing (/portal-select)"]
    Landing -->|"Student Choice"| SLogin["/student/login & /student/register"]
    Landing -->|"Employer Choice"| RLogin["/recruiter/login & /recruiter/register"]

    subgraph StudentPortal["Student / Job Seeker Experience"]
        SLogin --> SDash["/student/dashboard (StudentLayout)"]
        SDash --> SNav["Jobs, Internships, Saved, Applications, Resume Studio, Skills"]
    end

    subgraph RecruiterPortal["Hiring Team / Recruiter Experience"]
        RLogin --> RDash["/recruiter/dashboard (RecruiterLayout)"]
        RDash --> RNav["Org Profile, Post Opportunities, Pipeline, Candidate Search"]
    end

    subgraph BackendEngine["Unified FastAPI + PostgreSQL 18 Core"]
        SLogin -->|"POST /api/v1/auth/student/*"| API["FastAPI Security & RBAC Engine"]
        RLogin -->|"POST /api/v1/auth/recruiter/*"| API
        SLogin -->|"POST /api/v1/auth/google (student)"| API
        RLogin -->|"POST /api/v1/auth/google (recruiter)"| API
        API --> DB[(PostgreSQL 18: users, student_profiles, recruiter_profiles, companies, memberships)]
    end
```

---

## 2. Implemented Modules

| # | Module | Scope |
| :- | :--- | :--- |
| **1** | **Database Schema & Migrations** | `users` (`full_name`, `google_sub`, `email_verified`, nullable `hashed_password`), `companies` (`industry`, `company_size`, `location`), `recruiter_company_memberships`. Alembic revision applied. |
| **2** | **Core Auth & Security** | Argon2id hashing, HS256 JWT tokens, Google OpenID token verifier (`verify_google_id_token`). |
| **3** | **Pydantic Validation Schemas** | `StudentRegisterRequest`, `StudentLoginRequest`, `RecruiterRegisterRequest`, `RecruiterLoginRequest`, `GoogleAuthRequest`. |
| **4** | **Student Auth Endpoints** | `POST /api/v1/auth/student/register` & `POST /api/v1/auth/student/login` (blocks recruiters with guidance). |
| **5** | **Hiring Team Auth Endpoints** | `POST /api/v1/auth/recruiter/register` & `POST /api/v1/auth/recruiter/login` (blocks students with guidance). |
| **6** | **Google OAuth & Role Protection** | `POST /api/v1/auth/google` with strict cross-portal role validation and safe provisioning. |
| **7** | **Company & Profile Services** | `GET /api/v1/companies/my-company` with team member roster, `students/profile`, `recruiters/profile`. |
| **8** | **Backend Pytest Verification** | 9 comprehensive tests verifying lifecycle, isolation, and RBAC (`pytest` 100% passing). |
| **9** | **Tailwind Palette & Design System** | Midnight Navy `#10172A`, Deep Indigo `#202B50`, Electric Blue `#477BFF`, Aurora Violet `#9667F5`, Aqua Cyan `#39CBD4`, Cloud White `#F7F8FC`. |
| **10** | **Portal Selection Landing Page** | `/portal-select` with custom CareerOne SVG illustrations for Student & Recruiter cards. |
| **11** | **Dedicated Student Login** | `/student/login` with Remember me, password toggle, Google sign-in, demo autofill, and error handling. |
| **12** | **Dedicated Student Register** | `/student/register` with password strength meter, terms consent, progressive profile inputs. |
| **13** | **Dedicated Recruiter Login** | `/recruiter/login` with work email validation, corporate recovery modal, Google Workspace sign-in, demo autofill. |
| **14** | **Dedicated Recruiter Register** | `/recruiter/register` with two-step personal & organization info, industry/company size selectors, verification notice. |
| **15** | **Student Portal Layout** | `StudentLayout` with student-specific sidebar (Dashboard, Explore Jobs, Internships, Applications, Resume Studio, Skills). |
| **16** | **Hiring Team Portal Layout** | `RecruiterLayout` with hiring workspace sidebar (Dashboard, Org Profile, Post Job, Pipeline, Candidates). |
| **17** | **Role Route Guards & Context** | `ProtectedRoute` prevents cross-portal snooping; `AuthContext` provides portal-aware authentication methods. |
| **18** | **End-to-End Build & Test** | Frontend Vite build (`npm run build`) and Backend Pytest suite verified error-free. |

---

## 3. Quickstart & Execution Commands

### Terminal 1: Launch FastAPI Backend
```powershell
cd d:\CAREERONE\backend
.\venv\Scripts\uvicorn.exe app.main:app --reload --host 127.0.0.1 --port 8000
```
- API Base: `http://127.0.0.1:8000/`
- Interactive Swagger OpenAPI Docs: `http://127.0.0.1:8000/docs`
- Health Endpoint: `http://127.0.0.1:8000/health`

### Terminal 2: Launch React Frontend
```powershell
cd d:\CAREERONE\frontend
npm run dev
```
- Web Application: `http://localhost:5173/`

---

## 4. Test Credentials & Demo Accounts

| Portal | URL Path | Demo Account | Password |
| :--- | :--- | :--- | :--- |
| **Portal Selection** | `/portal-select` | *Landing page to choose portal* | — |
| **Student Portal** | `/student/login` | `student.demo@careerone.com` | `Student@12345` |
| **Hiring Team Portal** | `/recruiter/login` | `recruiter.demo@techcorp.com` | `Recruiter@12345` |
| **Admin Console** | `/login` -> Admin Demo | `admin@careerone.com` | `Admin@12345` |

*(Tip: Both login pages feature an **Autofill Demo** button for instant one-click evaluation without typing.)*
