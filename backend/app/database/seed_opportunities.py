import uuid
from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from app.database.session import SessionLocal
from app.models.company import Company
from app.models.opportunity import Opportunity, OpportunityType, WorkMode, OpportunityStatus


def seed_data():
    db: Session = SessionLocal()
    try:
        print("[INFO] Seeding companies and opportunities...")

        # 1. Companies
        companies_data = [
            {
                "name": "TechCorp Global",
                "website": "https://techcorp.example.com",
                "industry": "Enterprise Software & Cloud",
                "company_size": "1000-5000",
                "location": "Bangalore, India",
                "description": "Leading enterprise software and cloud automation solutions provider.",
                "is_verified": True,
            },
            {
                "name": "Innovate AI Labs",
                "website": "https://innovateai.example.io",
                "industry": "Artificial Intelligence & Robotics",
                "company_size": "200-500",
                "location": "Pune, India",
                "description": "Pioneering generative AI models, computer vision, and autonomous agent workflows.",
                "is_verified": True,
            },
            {
                "name": "Google India",
                "website": "https://careers.google.com",
                "industry": "Internet & Technology",
                "company_size": "10000+",
                "location": "Hyderabad / Bangalore, India",
                "description": "Organizing the world's information and making it universally accessible and useful.",
                "is_verified": True,
            },
            {
                "name": "Razorpay",
                "website": "https://razorpay.com",
                "industry": "Fintech & Digital Banking",
                "company_size": "1000-5000",
                "location": "Bangalore, India",
                "description": "Powering financial infrastructure and payment processing for millions of businesses.",
                "is_verified": True,
            },
        ]

        companies = {}
        for cdata in companies_data:
            existing = db.query(Company).filter(Company.name == cdata["name"]).first()
            if not existing:
                company = Company(
                    id=uuid.uuid4(),
                    **cdata
                )
                db.add(company)
                db.flush()
                companies[cdata["name"]] = company
            else:
                companies[cdata["name"]] = existing

        # 2. Opportunities with precise eligibility criteria
        now = datetime.now(timezone.utc)
        deadline_30d = now + timedelta(days=30)
        deadline_45d = now + timedelta(days=45)
        deadline_60d = now + timedelta(days=60)

        opportunities_data = [
            {
                "company_name": "TechCorp Global",
                "title": "Junior Full-Stack Software Engineer",
                "opportunity_type": OpportunityType.FULL_TIME,
                "work_mode": WorkMode.HYBRID,
                "location": "Bangalore, India",
                "description": "Join our platform core engineering team building high-performance APIs and interactive micro-frontends.",
                "responsibilities": [
                    "Design, implement, and maintain RESTful APIs using Python and FastAPI.",
                    "Develop reactive user interfaces using React, Vite, and Tailwind CSS.",
                    "Write automated test suites with Pytest and Jest.",
                    "Collaborate with DevOps on Docker containerization and CI/CD pipelines.",
                ],
                "eligible_degrees": ["B.Tech", "B.E.", "MCA", "B.Sc Computer Science"],
                "eligible_departments": ["Computer Science", "Information Technology", "Electronics and Communication"],
                "eligible_graduation_years": [2025, 2026],
                "required_skills": ["Python", "FastAPI", "React", "PostgreSQL"],
                "preferred_skills": ["Docker", "Tailwind CSS", "Git"],
                "min_experience_years": 0,
                "max_experience_years": 2,
                "salary_or_stipend": "₹8,00,000 - ₹12,00,000 LPA",
                "application_deadline": deadline_45d,
                "application_method": "integrated",
                "status": OpportunityStatus.ACTIVE,
                "is_featured": True,
                "source": "recruiter_verified",
            },
            {
                "company_name": "Innovate AI Labs",
                "title": "Machine Learning Research Intern",
                "opportunity_type": OpportunityType.INTERNSHIP,
                "work_mode": WorkMode.REMOTE,
                "location": "Remote, India",
                "description": "Collaborate with senior researchers on fine-tuning open-weights LLMs, retrieval-augmented generation (RAG), and evaluation frameworks.",
                "responsibilities": [
                    "Implement vector search pipelines with ChromaDB and pgvector.",
                    "Evaluate LLM benchmark outputs using automated semantic judges.",
                    "Build interactive demonstration dashboards using Streamlit or React.",
                    "Document experimental methodologies and publish research findings.",
                ],
                "eligible_degrees": ["B.Tech", "M.Tech", "MCA", "Dual Degree"],
                "eligible_departments": ["Computer Science", "Artificial Intelligence", "Data Science"],
                "eligible_graduation_years": [2026, 2027],
                "required_skills": ["Python", "PyTorch", "NLP", "Machine Learning"],
                "preferred_skills": ["LangChain", "Transformers", "Git"],
                "min_experience_years": 0,
                "max_experience_years": 1,
                "salary_or_stipend": "₹45,000 / month",
                "application_deadline": deadline_30d,
                "application_method": "integrated",
                "status": OpportunityStatus.ACTIVE,
                "is_featured": True,
                "source": "recruiter_verified",
            },
            {
                "company_name": "Google India",
                "title": "Frontend React Developer (Graduate Trainee)",
                "opportunity_type": OpportunityType.ENTRY_LEVEL,
                "work_mode": WorkMode.ON_SITE,
                "location": "Hyderabad, India",
                "description": "Build accessible, performant, and delightful web experiences consumed by hundreds of millions of daily active users.",
                "responsibilities": [
                    "Develop reusable component libraries conforming to WCAG 2.1 AA accessibility.",
                    "Optimize rendering performance, bundle sizes, and Core Web Vitals.",
                    "Collaborate with UX designers on design tokens and micro-interactions.",
                ],
                "eligible_degrees": ["B.Tech", "B.E.", "BCA", "MCA"],
                "eligible_departments": ["Computer Science", "Information Technology", "Any Engineering Branch"],
                "eligible_graduation_years": [2025, 2026],
                "required_skills": ["React", "JavaScript", "HTML/CSS", "Tailwind CSS"],
                "preferred_skills": ["TypeScript", "Next.js", "Redux"],
                "min_experience_years": 0,
                "max_experience_years": 1,
                "salary_or_stipend": "₹14,00,000 - ₹18,00,000 LPA",
                "application_deadline": deadline_60d,
                "application_method": "integrated",
                "status": OpportunityStatus.ACTIVE,
                "is_featured": True,
                "source": "recruiter_verified",
            },
            {
                "company_name": "Razorpay",
                "title": "Backend Systems & Payments Engineer",
                "opportunity_type": OpportunityType.FULL_TIME,
                "work_mode": WorkMode.ON_SITE,
                "location": "Bangalore, India",
                "description": "Architect high-throughput, low-latency payment processing pipelines with zero-downtime tolerance.",
                "responsibilities": [
                    "Build resilient microservices processing financial transactions.",
                    "Optimize SQL queries, connection pooling, and caching with Redis.",
                    "Participate in on-call incident response and chaos testing drills.",
                ],
                "eligible_degrees": ["B.Tech", "B.E.", "MCA"],
                "eligible_departments": ["Computer Science", "Information Technology", "Software Engineering"],
                "eligible_graduation_years": [2025, 2026],
                "required_skills": ["Python", "SQL", "PostgreSQL", "Redis"],
                "preferred_skills": ["Go", "Kafka", "Docker"],
                "min_experience_years": 0,
                "max_experience_years": 2,
                "salary_or_stipend": "₹12,00,000 - ₹16,00,000 LPA",
                "application_deadline": deadline_45d,
                "application_method": "integrated",
                "status": OpportunityStatus.ACTIVE,
                "is_featured": False,
                "source": "recruiter_verified",
            },
            {
                "company_name": "TechCorp Global",
                "title": "Data Analytics & Business Intelligence Intern",
                "opportunity_type": OpportunityType.INTERNSHIP,
                "work_mode": WorkMode.HYBRID,
                "location": "Bangalore, India",
                "description": "Transform operational and marketing data into executive dashboards, cohort retention models, and predictive forecasts.",
                "responsibilities": [
                    "Extract and clean data from production read-replicas.",
                    "Create automated weekly reports and metric alerts.",
                    "Identify user drop-off bottlenecks in student onboarding funnels.",
                ],
                "eligible_degrees": ["B.Tech", "B.Sc", "B.Com", "BBA", "MCA"],
                "eligible_departments": ["All Branches Eligible"],
                "eligible_graduation_years": [2026, 2027],
                "required_skills": ["SQL", "Excel", "Data Analysis", "Python"],
                "preferred_skills": ["Tableau", "Power BI", "Pandas"],
                "min_experience_years": 0,
                "max_experience_years": 1,
                "salary_or_stipend": "₹30,000 / month",
                "application_deadline": deadline_30d,
                "application_method": "integrated",
                "status": OpportunityStatus.ACTIVE,
                "is_featured": False,
                "source": "recruiter_verified",
            },
            {
                "company_name": "Innovate AI Labs",
                "title": "DevOps & Cloud Automation Intern",
                "opportunity_type": OpportunityType.INTERNSHIP,
                "work_mode": WorkMode.REMOTE,
                "location": "Remote, India",
                "description": "Work with Kubernetes cluster management, Helm charts, and continuous deployment pipelines across AWS and GCP.",
                "responsibilities": [
                    "Maintain containerized development environments with Docker Compose.",
                    "Automate testing workflows in GitHub Actions.",
                    "Monitor infrastructure health with Prometheus and Grafana dashboards.",
                ],
                "eligible_degrees": ["B.Tech", "B.E.", "BCA", "MCA"],
                "eligible_departments": ["Computer Science", "Information Technology", "Electrical"],
                "eligible_graduation_years": [2026, 2027],
                "required_skills": ["Docker", "Linux", "Git", "Bash"],
                "preferred_skills": ["Kubernetes", "AWS", "CI/CD"],
                "min_experience_years": 0,
                "max_experience_years": 1,
                "salary_or_stipend": "₹35,000 / month",
                "application_deadline": deadline_60d,
                "application_method": "integrated",
                "status": OpportunityStatus.ACTIVE,
                "is_featured": False,
                "source": "recruiter_verified",
            },
        ]

        created_count = 0
        for opp in opportunities_data:
            company = companies[opp["company_name"]]
            existing_opp = db.query(Opportunity).filter(
                Opportunity.title == opp["title"],
                Opportunity.company_id == company.id
            ).first()

            if not existing_opp:
                opp_copy = {k: v for k, v in opp.items() if k != "company_name"}
                opportunity = Opportunity(
                    id=uuid.uuid4(),
                    company_id=company.id,
                    **opp_copy
                )
                db.add(opportunity)
                created_count += 1

        db.commit()
        print(f"[SUCCESS] Successfully seeded {created_count} opportunities!")
    except Exception as e:
        db.rollback()
        print(f"[ERROR] Seeding failed: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    seed_data()
