import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Briefcase, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  Bookmark, 
  BookmarkCheck, 
  ArrowLeft, 
  Share2, 
  Send, 
  Loader2, 
  Sparkles, 
  Check, 
  X, 
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import opportunityService from '../../services/opportunityService';
import { useAuth } from '../../context/AuthContext';

export default function OpportunityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [opportunity, setOpportunity] = useState(null);
  const [eligibility, setEligibility] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checkingEligibility, setCheckingEligibility] = useState(false);
  const [applying, setApplying] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOpportunityAndEligibility = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await opportunityService.getOpportunityById(id);
        setOpportunity(data);

        // If authenticated, check eligibility and saved status
        if (isAuthenticated && user?.role === 'student') {
          setCheckingEligibility(true);
          try {
            const elig = await opportunityService.checkEligibility(id);
            setEligibility(elig);
          } catch (e) {
            console.warn('Could not compute eligibility:', e);
          } finally {
            setCheckingEligibility(false);
          }

          try {
            const savedList = await opportunityService.getSavedOpportunities();
            setIsSaved(savedList.some((s) => s.opportunity_id === id));
          } catch (e) {
            // Ignore
          }
        }
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load opportunity details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunityAndEligibility();
  }, [id, isAuthenticated, user]);

  const handleToggleSave = async () => {
    if (!isAuthenticated) {
      navigate('/student/login');
      return;
    }
    try {
      if (isSaved) {
        await opportunityService.unsaveOpportunity(id);
        setIsSaved(false);
      } else {
        await opportunityService.saveOpportunity(id);
        setIsSaved(true);
      }
    } catch (err) {
      console.error('Save toggle error:', err);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate('/student/login');
      return;
    }
    setApplying(true);
    try {
      await opportunityService.applyToOpportunity({
        opportunity_id: id,
        notes: 'Submitted via CareerOne 1-Click Application.',
        is_external: opportunity.application_method === 'external' ? 'yes' : 'no',
      });
      setApplySuccess(true);
    } catch (err) {
      setError(err.response?.data?.detail || 'Application submission failed.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F6F2]">
        <div className="flex flex-col items-center gap-3 text-[#737B83]">
          <Loader2 className="w-8 h-8 animate-spin text-[#39796F]" />
          <span className="text-sm font-semibold text-[#243447]">Loading opportunity details...</span>
        </div>
      </div>
    );
  }

  if (error || !opportunity) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex p-3 rounded-[8px] bg-[#FAF3F0] text-[#D58B70] border border-[#F5E5DF] mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-[#243447] mb-2">Opportunity Not Available</h2>
        <p className="text-sm text-[#737B83] mb-6">{error || 'This posting may have expired or been removed.'}</p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 h-[42px] px-6 rounded-[8px] bg-[#243447] text-white text-xs font-semibold hover:bg-[#1D2A3A] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Opportunities</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737B83] hover:text-[#252B32] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all opportunities</span>
          </Link>
          <span className="text-xs text-[#737B83]">Ref: {opportunity.id.slice(0, 8)}</span>
        </div>

        {/* Opportunity Hero Header Card */}
        <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#243447] font-semibold text-lg flex items-center justify-center shrink-0">
                {opportunity.company?.name ? opportunity.company.name.charAt(0) : 'C'}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
                    {opportunity.title}
                  </h1>
                  {opportunity.is_featured && (
                    <span className="px-2 py-0.5 rounded-[6px] bg-[#FAF3F0] text-[#D58B70] border border-[#F5E5DF] text-[11px] font-semibold">
                      Featured
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#737B83]">
                  <span className="font-semibold text-[#252B32]">{opportunity.company?.name}</span>
                  {opportunity.company?.is_verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#39796F] font-semibold bg-[#F0F7F6] border border-[#DCEEED] px-2 py-0.5 rounded-[6px]">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified Employer
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 pt-1.5 text-xs text-[#737B83]">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#737B83]" />
                    <span>{opportunity.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-[#737B83]" />
                    <span className="capitalize">{opportunity.work_mode.replace('_', ' ')} • {opportunity.opportunity_type.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-[#39796F]" />
                    <span className="font-semibold text-[#252B32]">{opportunity.salary_or_stipend}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center gap-2.5 shrink-0 pt-2 md:pt-0">
              <button
                type="button"
                onClick={handleToggleSave}
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition ${
                  isSaved
                    ? 'border-[#39796F] bg-[#F0F7F6] text-[#39796F]'
                    : 'border-[#E7E5DF] bg-white hover:bg-[#F7F6F2] text-[#737B83] hover:text-[#252B32]'
                }`}
                title={isSaved ? 'Opportunity Saved' : 'Save Opportunity'}
              >
                {isSaved ? <BookmarkCheck className="w-4 h-4 text-[#39796F]" /> : <Bookmark className="w-4 h-4" />}
              </button>

              {applySuccess ? (
                <div className="h-[42px] px-5 rounded-[8px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#39796F]" />
                  <span>Applied Successfully</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleApply}
                  disabled={applying}
                  className="h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] disabled:opacity-50 text-white text-sm font-semibold transition flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
                >
                  {applying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Apply Now</span>
                      <Send className="w-3.5 h-3.5 text-[#D58B70]" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Deterministic Eligibility Checker Widget ── */}
        {isAuthenticated && user?.role === 'student' && (
          <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-[8px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#243447]">CareerOne Eligibility Evaluation</h3>
                  <p className="text-[11px] text-[#737B83]">Deterministic check against opportunity requirements</p>
                </div>
              </div>

              {eligibility && (
                <span
                  className={`px-2.5 py-1 rounded-[6px] text-xs font-medium border ${
                    eligibility.status === 'ELIGIBLE'
                      ? 'bg-[#F0F7F6] text-[#39796F] border-[#DCEEED]'
                      : eligibility.status === 'PARTIALLY_ELIGIBLE'
                      ? 'bg-[#FAF3F0] text-[#D58B70] border-[#F5E5DF]'
                      : eligibility.status === 'INSUFFICIENT_INFORMATION'
                      ? 'bg-[#F7F6F2] text-[#737B83] border-[#E7E5DF]'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                >
                  {eligibility.status.replace(/_/g, ' ')} ({eligibility.match_percentage}%)
                </span>
              )}
            </div>

            {checkingEligibility ? (
              <div className="py-6 flex items-center justify-center gap-2 text-xs text-[#737B83]">
                <Loader2 className="w-4 h-4 animate-spin text-[#39796F]" />
                <span>Evaluating profile against requirements...</span>
              </div>
            ) : eligibility ? (
              <div className="space-y-4">
                <p className="text-xs text-[#252B32] bg-[#F7F6F2] p-3 rounded-[10px] border border-[#E7E5DF] leading-relaxed">
                  {eligibility.summary}
                </p>

                {/* Criteria Checklist Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {eligibility.criteria.map((crit, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-[10px] border border-[#E7E5DF] bg-white flex items-start gap-2.5"
                    >
                      <div className="shrink-0 mt-0.5">
                        {crit.status === 'matched' ? (
                          <div className="w-4 h-4 rounded-full bg-[#F0F7F6] text-[#39796F] flex items-center justify-center font-bold">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        ) : crit.status === 'partial' ? (
                          <div className="w-4 h-4 rounded-full bg-[#FAF3F0] text-[#D58B70] flex items-center justify-center text-[10px] font-bold">
                            ~
                          </div>
                        ) : crit.status === 'unknown' ? (
                          <div className="w-4 h-4 rounded-full bg-[#F7F6F2] text-[#737B83] flex items-center justify-center text-[10px]">
                            ?
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                            <X className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#252B32]">{crit.name}</span>
                          <span className="text-[10px] text-[#737B83] capitalize">{crit.status}</span>
                        </div>
                        <p className="text-[11px] text-[#737B83] mt-0.5 leading-snug">{crit.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Skills Analysis */}
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                  {eligibility.matched_skills.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-medium text-[#39796F] text-[11px]">Matched Skills:</span>
                      {eligibility.matched_skills.map((s, i) => (
                        <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F0F7F6] text-[#39796F] border border-[#DCEEED] rounded-[6px] text-[11px] font-medium">
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                          <span>{s}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  {eligibility.missing_skills.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-medium text-[#C27357] text-[11px]">Missing Required:</span>
                      {eligibility.missing_skills.map((s, i) => (
                        <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FAF3F0] text-[#C27357] border border-[#F5E5DF] rounded-[6px] text-[11px] font-medium">
                          <X className="w-2.5 h-2.5 stroke-[2.5]" />
                          <span>{s}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* Opportunity Details Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-5">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#243447] mb-2.5">Role Overview</h3>
                <p className="text-xs sm:text-sm text-[#252B32] leading-relaxed whitespace-pre-line">
                  {opportunity.description}
                </p>
              </div>

              {opportunity.responsibilities?.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#243447] mb-2.5">Core Responsibilities</h3>
                  <ul className="space-y-2">
                    {opportunity.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#737B83] leading-snug">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#39796F] shrink-0 mt-1.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#243447] mb-2.5">Required & Preferred Skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {opportunity.required_skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-[6px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] font-semibold text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                  {opportunity.preferred_skills?.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-[6px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#737B83] text-xs font-medium"
                    >
                      {skill} (preferred)
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Info (1 col) */}
          <div className="space-y-6">
            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-3.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#737B83]">Opportunity Snapshot</h4>
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-[#737B83] block text-[11px]">Application Deadline</span>
                  <span className="font-semibold text-[#252B32]">
                    {opportunity.application_deadline
                      ? new Date(opportunity.application_deadline).toLocaleDateString()
                      : 'Rolling Basis'}
                  </span>
                </div>
                <div>
                  <span className="text-[#737B83] block text-[11px]">Eligible Degrees</span>
                  <span className="font-semibold text-[#252B32]">
                    {opportunity.eligible_degrees.length > 0 ? opportunity.eligible_degrees.join(', ') : 'All Degrees'}
                  </span>
                </div>
                <div>
                  <span className="text-[#737B83] block text-[11px]">Eligible Graduation Batches</span>
                  <span className="font-semibold text-[#252B32]">
                    {opportunity.eligible_graduation_years.length > 0
                      ? opportunity.eligible_graduation_years.join(', ')
                      : 'All Batches'}
                  </span>
                </div>
                <div>
                  <span className="text-[#737B83] block text-[11px]">Experience Window</span>
                  <span className="font-semibold text-[#252B32]">
                    {opportunity.min_experience_years} - {opportunity.max_experience_years} years
                  </span>
                </div>
              </div>
            </div>

            {/* Company About */}
            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#737B83]">About Employer</h4>
              <div className="text-sm font-bold text-[#243447]">{opportunity.company?.name}</div>
              <p className="text-xs text-[#737B83] leading-relaxed">
                {opportunity.company?.description || 'Verified hiring partner on CareerOne.'}
              </p>
              {opportunity.company?.website && (
                <a
                  href={opportunity.company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#39796F] hover:underline pt-1"
                >
                  <span>Visit Company Website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
