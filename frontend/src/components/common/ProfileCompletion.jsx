import React from 'react';
import { CheckCircle2, Circle, ArrowRight, Sparkles, FileText, GraduationCap, Award, User, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * ProfileCompletion Component
 * 
 * Displays student profile completeness percentage with an interactive checklist
 * of foundational items needed to maximize recruiter discovery and eligibility scoring.
 */
export const ProfileCompletion = ({ profile = {}, onEditClick }) => {
  const steps = [
    {
      id: 'basic',
      label: 'Personal & Contact Details',
      desc: 'Full name, email, and phone number',
      isComplete: Boolean(profile?.full_name && (profile?.phone || profile?.email)),
      icon: User,
    },
    {
      id: 'academics',
      label: 'Academic Qualification',
      desc: 'Degree, department, college, and graduation year',
      isComplete: Boolean(profile?.degree && profile?.department && profile?.graduation_year),
      icon: GraduationCap,
    },
    {
      id: 'skills',
      label: 'Technical Skill Portfolio',
      desc: 'At least 3 verified technical skills',
      isComplete: Boolean(profile?.skills && profile?.skills.length >= 3),
      icon: Award,
    },
    {
      id: 'resume',
      label: 'Professional Resume',
      desc: 'Uploaded PDF or verified resume link',
      isComplete: Boolean(profile?.resume_url),
      icon: FileText,
    },
    {
      id: 'links',
      label: 'Professional Links',
      desc: 'LinkedIn or GitHub profile URL',
      isComplete: Boolean(profile?.linkedin_url || profile?.github_url),
      icon: LinkIcon,
    },
  ];

  const completedCount = steps.filter((s) => s.isComplete).length;
  const percentage = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4 font-sans">
      <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#39796F]" />
          <h3 className="text-sm font-bold text-[#243447]">
            Profile Completeness
          </h3>
        </div>
        <span className="text-xs font-bold text-[#39796F] px-2.5 py-0.5 rounded-[6px] bg-[#39796F]/10 border border-[#39796F]/20">
          {percentage}% Complete
        </span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="w-full bg-[#F7F6F2] h-2 rounded-full overflow-hidden border border-[#E7E5DF]">
          <div
            className="bg-[#39796F] h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-[#737B83]">
          <span>{completedCount} of {steps.length} milestones complete</span>
          <span>{percentage === 100 ? 'All prerequisites met' : 'Complete all to boost recruiter match'}</span>
        </div>
      </div>

      {/* Milestones List */}
      <div className="space-y-2 pt-1">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.id}
              className={`flex items-center justify-between p-2.5 rounded-[8px] transition border ${
                step.isComplete
                  ? 'bg-[#F0F7F6]/50 border-[#DCEEED] text-[#252B32]'
                  : 'bg-[#F7F6F2]/40 border-[#E7E5DF] text-[#737B83]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {step.isComplete ? (
                  <CheckCircle2 className="w-4 h-4 text-[#39796F] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#737B83] shrink-0" />
                )}
                <div className="min-w-0">
                  <p className={`text-xs font-semibold ${step.isComplete ? 'text-[#243447]' : 'text-[#737B83]'}`}>
                    {step.label}
                  </p>
                  <p className="text-[10px] text-[#737B83] truncate">{step.desc}</p>
                </div>
              </div>

              {!step.isComplete && onEditClick && (
                <button
                  type="button"
                  onClick={onEditClick}
                  className="text-[11px] font-semibold text-[#39796F] hover:underline shrink-0 ml-2 inline-flex items-center gap-0.5"
                >
                  <span>Add</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {percentage < 100 && (
        <div className="pt-2">
          <Link
            to="/student/profile"
            className="w-full h-[36px] rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] hover:bg-white hover:border-[#243447] text-[#243447] text-xs font-semibold transition inline-flex items-center justify-center gap-1.5"
          >
            <span>Update Profile Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#39796F]" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProfileCompletion;
