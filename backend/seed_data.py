"""
Seed initial demo accounts for CareerOne Phase 1.
Creates:
- Admin: admin@careerone.com / Admin@12345
- Student: student.demo@careerone.com / Student@12345
- Recruiter: recruiter.demo@techcorp.com / Recruiter@12345
"""
from app.database.session import SessionLocal
from app.models.user import User, UserRole
from app.models.company import Company
from app.models.student import StudentProfile
from app.models.recruiter import RecruiterProfile
from app.core.security import hash_password


def seed_database():
    db = SessionLocal()
    try:
        # 1. Admin Account
        admin = db.query(User).filter(User.email == "admin@careerone.com").first()
        if not admin:
            admin = User(
                email="admin@careerone.com",
                hashed_password=hash_password("Admin@12345"),
                role=UserRole.ADMIN,
                is_active=True,
                is_verified=True
            )
            db.add(admin)
            print("  [+] Created demo Admin: admin@careerone.com / Admin@12345")
        else:
            print("  [.] Admin already exists.")

        # 2. Company for Recruiter
        company = db.query(Company).filter(Company.name == "TechCorp Global").first()
        if not company:
            company = Company(
                name="TechCorp Global",
                website="https://techcorp-global.example.com",
                description="Global pioneer in distributed cloud and enterprise AI solutions.",
                is_verified=True
            )
            db.add(company)
            db.flush()
            print("  [+] Created demo Company: TechCorp Global")

        # 3. Recruiter Account
        recruiter = db.query(User).filter(User.email == "recruiter.demo@techcorp.com").first()
        if not recruiter:
            recruiter = User(
                email="recruiter.demo@techcorp.com",
                hashed_password=hash_password("Recruiter@12345"),
                role=UserRole.RECRUITER,
                is_active=True,
                is_verified=True
            )
            db.add(recruiter)
            db.flush()

            recruiter_profile = RecruiterProfile(
                user_id=recruiter.id,
                company_id=company.id,
                full_name="Priya Patel",
                work_email="recruiter.demo@techcorp.com",
                job_title="Lead University Talent Acquisition",
                organization_name="TechCorp Global",
                organization_website="https://techcorp-global.example.com",
                phone="+91 98765 43210"
            )
            db.add(recruiter_profile)
            print("  [+] Created demo Recruiter: recruiter.demo@techcorp.com / Recruiter@12345")
        else:
            print("  [.] Recruiter already exists.")

        # 4. Student Account
        student = db.query(User).filter(User.email == "student.demo@careerone.com").first()
        if not student:
            student = User(
                email="student.demo@careerone.com",
                hashed_password=hash_password("Student@12345"),
                role=UserRole.STUDENT,
                is_active=True,
                is_verified=True
            )
            db.add(student)
            db.flush()

            student_profile = StudentProfile(
                user_id=student.id,
                full_name="Aarav Sharma",
                phone="+91 91234 56789",
                college="National Institute of Technology",
                degree="Bachelor of Technology",
                department="Computer Science & Engineering",
                graduation_year=2026,
                location="Bengaluru, Karnataka",
                professional_summary="Pre-final year CSE student enthusiastic about scalable distributed systems, modern web architecture, and algorithmic design.",
                skills=["Python", "FastAPI", "React", "PostgreSQL", "Tailwind CSS", "Docker", "Git"],
                linkedin_url="https://linkedin.com/in/aarav-sharma-demo",
                github_url="https://github.com/aarav-sharma-demo"
            )
            db.add(student_profile)
            print("  [+] Created demo Student: student.demo@careerone.com / Student@12345")
        else:
            print("  [.] Student already exists.")

        db.commit()
        print("\nDatabase seeded successfully with ready-to-test credentials!")
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
