import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Bookmark, 
  BookmarkCheck,
  GraduationCap,
  Clock,
  Sparkles
} from 'lucide-react';

/**
 * Handcrafted Internship Card
 *
 * Requirements:
 * - White background, 12px border radius, 1px solid #E7E5DF, 20px padding (p-5)
 * - Displays: Organization name, Internship role, Duration, Stipend information,
 *   Work mode, Eligibility, Application deadline, Apply Now button, View Details button
 * - Circular bookmark icon on the right
 * - Consistent card design across the platform
 */
export function InternshipCard({
  internship,
  isSaved = false,
  onToggleSave,
  onApply,
  showApply = true,
  className = '',
}) {
  const companyName = internship?.company?.name || internship?.company_name || 'Organization';
  const companyInitial = companyName.charAt(0).toUpperCase();
  const deadline = internship?.application_deadline 
    ? new Date(internship.application_deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    : 'Open';
  const duration = internship?.duration_months ? `${internship.duration_months} Months` : '3–6 Months';
  const batches = internship?.eligible_batches?.join(', ') || '2025, 2026';

  return (
    <div
      className={`bg-white border border-[#E7E5DF] rounded-[12px] p-5 shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] hover:border-[#39796F]/40 transition-colors duration-150 flex flex-col justify-between ${className}`}
    >
      <div className="space-y-3.5">
        {/* Top Section */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Organization Logo / Emblem */}
            <div className="w-10 h-10 rounded-[8px] bg-[#39796F]/10 border border-[#39796F]/20 text-[#39796F] font-semibold flex items-center justify-center text-sm shrink-0">
              {companyInitial}
            </div>

            {/* Role & Organization */}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#39796F] bg-[#F0F7F6] px-1.5 py-0.5 rounded-[4px]">
                  Internship
                </span>
              </div>
              <Link
                to={`/opportunities/${internship.id}`}
                className="text-sm font-semibold text-[#243447] hover:text-[#39796F] transition-colors line-clamp-1 block mt-0.5"
              >
                {internship.title}
              </Link>
              <div className="text-xs text-[#737B83] truncate mt-0.5">
                {companyName}
              </div>
            </div>
          </div>

          {/* Bookmark Icon Button (Circular) */}
          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(internship.id)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] transition-colors shrink-0"
              aria-label={isSaved ? 'Remove from saved' : 'Save internship'}
            >
              {isSaved ? (
                <BookmarkCheck className="w-4 h-4 text-[#39796F]" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Middle Section: Duration, Stipend, Work Mode, Eligibility */}
        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 pt-1 text-xs text-[#737B83]">
          <div className="flex items-center gap-1.5 truncate">
            <Clock className="w-3.5 h-3.5 text-[#737B83] shrink-0" />
            <span>Duration: <strong className="font-semibold text-[#252B32]">{duration}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <DollarSign className="w-3.5 h-3.5 text-[#39796F] shrink-0" />
            <span>Stipend: <strong className="font-semibold text-[#252B32]">{internship.salary_or_stipend || 'Unpaid / Certificate'}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#737B83] shrink-0" />
            <span className="capitalize">{internship.location || 'Remote'} ({internship.work_mode || 'hybrid'})</span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <GraduationCap className="w-3.5 h-3.5 text-[#737B83] shrink-0" />
            <span>Batch: <strong className="font-semibold text-[#252B32]">{batches}</strong></span>
          </div>
        </div>

        {/* Skills Tags */}
        {internship.required_skills && internship.required_skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {internship.required_skills.slice(0, 3).map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-[6px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B32] text-[11px] font-medium"
              >
                {skill}
              </span>
            ))}
            {internship.required_skills.length > 3 && (
              <span className="text-[10px] text-[#737B83] self-center">
                +{internship.required_skills.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Section: Deadline & Action Buttons */}
      <div className="pt-4 mt-3 border-t border-[#E7E5DF] flex items-center justify-between gap-2">
        <div className="text-[11px] text-[#737B83]">
          Deadline: <span className="font-medium text-[#252B32]">{deadline}</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/opportunities/${internship.id}`}
            className="h-[36px] min-h-[36px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] text-xs font-semibold inline-flex items-center justify-center hover:bg-[#F7F6F2] hover:border-[#D0CFC9] transition-colors"
          >
            View Details
          </Link>

          {showApply && (
            <Link
              to={`/opportunities/${internship.id}`}
              className="h-[36px] min-h-[36px] px-4 rounded-[8px] bg-[#243447] text-white text-xs font-semibold inline-flex items-center justify-center hover:bg-[#1D2A3A] transition-colors"
            >
              Apply Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default InternshipCard;
