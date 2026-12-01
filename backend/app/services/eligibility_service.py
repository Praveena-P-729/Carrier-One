from typing import List, Tuple
from app.models.student import StudentProfile
from app.models.opportunity import Opportunity
from app.schemas.eligibility import (
    EligibilityCheckResponse,
    EligibilityStatus,
    CriterionResult,
    CriterionStatus,
)


def evaluate_eligibility(
    profile: StudentProfile | None,
    opportunity: Opportunity
) -> EligibilityCheckResponse:
    """
    Deterministic rule-based eligibility evaluation engine.
    Compares student academic profile and skill inventory with opportunity constraints.
    """
    criteria: List[CriterionResult] = []
    matched_skills: List[str] = []
    missing_skills: List[str] = []
    actionable_advice: List[str] = []

    # If student has no profile at all
    if not profile:
        return EligibilityCheckResponse(
            opportunity_id=opportunity.id,
            opportunity_title=opportunity.title,
            company_name=opportunity.company.name if opportunity.company else "Employer",
            status=EligibilityStatus.INSUFFICIENT_INFORMATION,
            match_percentage=0,
            summary="Your profile is not yet completed. Complete your student profile to evaluate eligibility.",
            criteria=[
                CriterionResult(
                    name="Profile Status",
                    status=CriterionStatus.UNKNOWN,
                    student_value="Incomplete",
                    required_value="Completed Profile",
                    message="Please add your degree, department, graduation year, and skills."
                )
            ],
            matched_skills=[],
            missing_skills=opportunity.required_skills,
            actionable_advice=["Navigate to Profile and complete your educational background."]
        )

    # 1. Degree Evaluation
    degree_matched = False
    if not opportunity.eligible_degrees:
        degree_status = CriterionStatus.MATCHED
        degree_msg = "Open to candidates from all academic degrees."
        degree_matched = True
    elif not profile.degree:
        degree_status = CriterionStatus.UNKNOWN
        degree_msg = f"Your degree is missing in your profile. Employer requires: {', '.join(opportunity.eligible_degrees)}."
    else:
        norm_student_deg = profile.degree.lower().strip()
        matched = any(
            d.lower().strip() in norm_student_deg or norm_student_deg in d.lower().strip()
            for d in opportunity.eligible_degrees
        )
        if matched:
            degree_status = CriterionStatus.MATCHED
            degree_msg = f"Your degree ({profile.degree}) fulfills the requirement."
            degree_matched = True
        else:
            degree_status = CriterionStatus.MISSING
            degree_msg = f"Employer requires {', '.join(opportunity.eligible_degrees)}, but your profile indicates {profile.degree}."

    criteria.append(CriterionResult(
        name="Degree Qualification",
        status=degree_status,
        student_value=profile.degree or "Not specified",
        required_value=", ".join(opportunity.eligible_degrees) if opportunity.eligible_degrees else "Any Degree",
        message=degree_msg
    ))

    # 2. Department Evaluation
    dept_matched = False
    if not opportunity.eligible_departments or any("all" in d.lower() for d in opportunity.eligible_departments):
        dept_status = CriterionStatus.MATCHED
        dept_msg = "Open to candidates from all academic departments/branches."
        dept_matched = True
    elif not profile.department:
        dept_status = CriterionStatus.UNKNOWN
        dept_msg = "Department is not specified in your profile."
    else:
        norm_student_dept = profile.department.lower().strip()
        matched = any(
            d.lower().strip() in norm_student_dept or norm_student_dept in d.lower().strip()
            for d in opportunity.eligible_departments
        )
        if matched:
            dept_status = CriterionStatus.MATCHED
            dept_msg = f"Your department ({profile.department}) matches employer criteria."
            dept_matched = True
        else:
            dept_status = CriterionStatus.MISSING
            dept_msg = f"Eligible branches: {', '.join(opportunity.eligible_departments)}. Your profile: {profile.department}."

    criteria.append(CriterionResult(
        name="Department / Major",
        status=dept_status,
        student_value=profile.department or "Not specified",
        required_value=", ".join(opportunity.eligible_departments) if opportunity.eligible_departments else "Any Branch",
        message=dept_msg
    ))

    # 3. Graduation Year Evaluation
    grad_matched = False
    if not opportunity.eligible_graduation_years:
        grad_status = CriterionStatus.MATCHED
        grad_msg = "All graduation batches are eligible."
        grad_matched = True
    elif not profile.graduation_year:
        grad_status = CriterionStatus.UNKNOWN
        grad_msg = "Graduation year is not provided in your profile."
    else:
        if profile.graduation_year in opportunity.eligible_graduation_years:
            grad_status = CriterionStatus.MATCHED
            grad_msg = f"Your graduation batch ({profile.graduation_year}) matches the hiring window."
            grad_matched = True
        else:
            grad_status = CriterionStatus.MISSING
            grad_msg = f"Eligible batches: {', '.join(map(str, opportunity.eligible_graduation_years))}. You listed {profile.graduation_year}."

    criteria.append(CriterionResult(
        name="Graduation Batch",
        status=grad_status,
        student_value=str(profile.graduation_year) if profile.graduation_year else "Not specified",
        required_value=", ".join(map(str, opportunity.eligible_graduation_years)) if opportunity.eligible_graduation_years else "Any Batch",
        message=grad_msg
    ))

    # 4. Technical Skills Evaluation
    student_skills_lower = {s.lower().strip() for s in (profile.skills or [])}
    for req_skill in opportunity.required_skills:
        if req_skill.lower().strip() in student_skills_lower:
            matched_skills.append(req_skill)
        else:
            missing_skills.append(req_skill)

    total_req = len(opportunity.required_skills)
    if total_req == 0:
        skill_status = CriterionStatus.MATCHED
        skill_msg = "No mandatory prerequisite skills listed."
        skill_score = 100
    else:
        skill_ratio = len(matched_skills) / total_req
        skill_score = int(skill_ratio * 100)
        if skill_ratio == 1.0:
            skill_status = CriterionStatus.MATCHED
            skill_msg = "You have all mandatory required skills for this position."
        elif skill_ratio >= 0.5:
            skill_status = CriterionStatus.PARTIAL
            skill_msg = f"You match {len(matched_skills)} of {total_req} mandatory skills. Missing: {', '.join(missing_skills)}."
            actionable_advice.append(f"Consider adding or practicing: {', '.join(missing_skills)}.")
        else:
            skill_status = CriterionStatus.MISSING
            skill_msg = f"You match only {len(matched_skills)} of {total_req} mandatory skills. Employer requires: {', '.join(missing_skills)}."
            actionable_advice.append(f"Build foundation in {', '.join(missing_skills)} to qualify for this role.")

    criteria.append(CriterionResult(
        name="Required Skill Match",
        status=skill_status,
        student_value=f"{len(matched_skills)} / {total_req} skills",
        required_value=", ".join(opportunity.required_skills),
        message=skill_msg
    ))

    # Determine Overall Result
    has_unknown = any(c.status == CriterionStatus.UNKNOWN for c in criteria)
    if has_unknown:
        overall_status = EligibilityStatus.INSUFFICIENT_INFORMATION
        summary = "Your profile is missing key details (such as degree, branch, or graduation year) required to compute eligibility."
        match_percentage = min(skill_score, 40)
    elif not degree_matched or not grad_matched:
        overall_status = EligibilityStatus.NOT_ELIGIBLE
        summary = "You do not meet the core academic or graduation batch criteria set by the employer."
        match_percentage = int(skill_score * 0.4)
    elif skill_status == CriterionStatus.MATCHED:
        overall_status = EligibilityStatus.ELIGIBLE
        summary = "Congratulations! Your degree, graduation year, and technical skills fully meet the requirements for this opportunity."
        match_percentage = 100
    elif skill_status == CriterionStatus.PARTIAL:
        overall_status = EligibilityStatus.PARTIALLY_ELIGIBLE
        summary = "Your academic background qualifies, but you are missing some required skills listed by the employer."
        match_percentage = int(50 + (skill_score * 0.4))
    else:
        overall_status = EligibilityStatus.NOT_ELIGIBLE
        summary = "Although your academic batch matches, your profile does not meet the minimum required technical skills."
        match_percentage = skill_score

    return EligibilityCheckResponse(
        opportunity_id=opportunity.id,
        opportunity_title=opportunity.title,
        company_name=opportunity.company.name if opportunity.company else "Employer",
        status=overall_status,
        match_percentage=match_percentage,
        summary=summary,
        criteria=criteria,
        matched_skills=matched_skills,
        missing_skills=missing_skills,
        actionable_advice=actionable_advice
    )
