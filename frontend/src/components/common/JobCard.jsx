import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Bookmark, 
  BookmarkCheck,
  Building2,
  Clock
} from 'lucide-react';

/**
 * Handcrafted Job Card
 *
 * Requirements:
 * - White background, 12px border radius, 1px solid #E7E5DF, 20px padding (p-5)
 * - Top section: Company logo on the left, Job title, Company name, Bookmark icon on the right
 * - Middle section: Job location, Job type, Experience requirement, Salary when available
 * - Bottom section: Posted date, Job status/info, View Details button, Apply Now button
 * - Clean, compact, no unnecessary decorative icons or oversized badges
 */
export function JobCard({
  job,
  isSaved = false,
  onToggleSave,
  onApply,
  showApply = true,
  className = '',
}) {
  const companyName = job?.company?.name || job?.company_name || 'Hiring Company';
  const companyInitial = companyName.charAt(0).toUpperCase();
  const postedDate = job?.created_at ? new Date(job.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Recently';

  return (
    <div
      className={`bg-white border border-[#E7E5DF] rounded-[12px] p-5 shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] hover:border-[#39796F]/40 transition-colors duration-150 flex flex-col justify-between ${className}`}
    >
      <div className="space-y-3.5">
        {/* Top Section */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Company Logo / Emblem */}
            <div className="w-10 h-10 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#243447] font-semibold flex items-center justify-center text-sm shrink-0">
              {companyInitial}
            </div>

            {/* Title & Company */}
            <div className="min-w-0">
              <Link
                to={`/opportunities/${job.id}`}
                className="text-sm font-semibold text-[#243447] hover:text-[#39796F] transition-colors line-clamp-1 block"
              >
                {job.title}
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
              onClick={() => onToggleSave(job.id)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] transition-colors shrink-0"
              aria-label={isSaved ? 'Remove from saved' : 'Save job'}
            >
              {isSaved ? (
                <BookmarkCheck className="w-4 h-4 text-[#39796F]" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Middle Section: Location, Type, Experience, Salary */}
        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 pt-1 text-xs text-[#737B83]">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#737B83] shrink-0" />
            <span className="truncate">{job.location || 'Remote'}</span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <Briefcase className="w-3.5 h-3.5 text-[#737B83] shrink-0" />
            <span className="capitalize truncate">{(job.work_mode || job.type || 'Full-time').replace('_', ' ')}</span>
          </div>

          <div className="flex items-center gap-1.5 truncate">
            <Clock className="w-3.5 h-3.5 text-[#737B83] shrink-0" />
            <span>{job.min_experience_years ? `${job.min_experience_years}+ Years Exp` : 'Fresher / Entry'}</span>
          </div>

          <div className="flex items-center gap-1.5 truncate font-medium text-[#252B32]">
            <DollarSign className="w-3.5 h-3.5 text-[#39796F] shrink-0" />
            <span className="truncate">{job.salary_or_stipend || job.salary_range || 'Competitive'}</span>
          </div>
        </div>

        {/* Skills Tags (compact, max 3) */}
        {job.required_skills && job.required_skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {job.required_skills.slice(0, 3).map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-[6px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B32] text-[11px] font-medium"
              >
                {skill}
              </span>
            ))}
            {job.required_skills.length > 3 && (
              <span className="text-[10px] text-[#737B83] self-center">
                +{job.required_skills.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Section: Posted Date & Action Buttons */}
      <div className="pt-4 mt-3 border-t border-[#E7E5DF] flex items-center justify-between gap-2">
        <div className="text-[11px] text-[#737B83]">
          Posted {postedDate}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/opportunities/${job.id}`}
            className="h-[36px] min-h-[36px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] text-xs font-semibold inline-flex items-center justify-center hover:bg-[#F7F6F2] hover:border-[#D0CFC9] transition-colors"
          >
            View Details
          </Link>

          {showApply && (
            <Link
              to={`/opportunities/${job.id}`}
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

export default JobCard;
