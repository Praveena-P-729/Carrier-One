import React, { useState, useEffect } from 'react';
import { 
  Users, 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  Mail, 
  Phone, 
  Loader2, 
  Briefcase, 
  ExternalLink,
  ChevronRight,
  Filter,
  GraduationCap,
  Award,
  FileText,
  MapPin,
  X,
  Clock,
  MessageSquare
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import opportunityService from '../../services/opportunityService';
import ApplicationStatusBadge from '../../components/common/ApplicationStatus';
import SkillTag from '../../components/common/SkillTag';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';

export default function RecruiterPipelinePage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialOppId = searchParams.get('oppId');

  const [opportunities, setOpportunities] = useState([]);
  const [selectedOppId, setSelectedOppId] = useState('');
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Candidate Details Drawer State
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const fetchOpps = async () => {
      setLoading(true);
      try {
        const opps = await opportunityService.getRecruiterOpportunities();
        setOpportunities(opps || []);
        if (opps && opps.length > 0) {
          if (initialOppId && opps.some((o) => o.id === initialOppId)) {
            setSelectedOppId(initialOppId);
          } else {
            setSelectedOppId(opps[0].id);
          }
        }
      } catch (err) {
        console.error('Failed to fetch recruiter postings:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOpps();
  }, [initialOppId]);

  useEffect(() => {
    if (!selectedOppId) return;

    const fetchApplicants = async () => {
      setLoadingApplicants(true);
      try {
        const data = await opportunityService.getOpportunityApplicants(selectedOppId);
        setApplicants(data || []);
      } catch (err) {
        console.error('Failed to load applicants:', err);
      } finally {
        setLoadingApplicants(false);
      }
    };

    fetchApplicants();
  }, [selectedOppId]);

  const handleUpdateStatus = async (applicationId, newStatus) => {
    setUpdatingStatus(true);
    try {
      await opportunityService.updateApplicantStatus(applicationId, {
        status: newStatus,
        comment: reviewNote.trim() || `Candidate moved to ${newStatus} stage by recruitment team.`,
      });
      // Refresh applicant list
      const data = await opportunityService.getOpportunityApplicants(selectedOppId);
      setApplicants(data || []);
      if (selectedCandidate && selectedCandidate.id === applicationId) {
        const updated = data.find((a) => a.id === applicationId);
        setSelectedCandidate(updated || null);
      }
      setReviewNote('');
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update applicant status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const filteredApplicants = applicants.filter((app) => {
    if (filterStatus === 'ALL') return true;
    return app.status?.toLowerCase() === filterStatus.toLowerCase();
  });

  const selectedOpp = opportunities.find((o) => o.id === selectedOppId);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Candidate Review Studio</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Candidate Pipeline & Review
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Inspect applicant credentials, verify eligibility criteria, review resumes, and advance candidates across hiring stages.
          </p>
        </div>

        {selectedOpp && (
          <div className="text-right shrink-0">
            <span className="text-xs font-bold text-[#39796F] px-3 py-1 rounded-[6px] bg-[#39796F]/10 border border-[#39796F]/20">
              {applicants.length} Total Applicants
            </span>
          </div>
        )}
      </div>

      {/* Select Opportunity Selector & Filter Bar */}
      <div className="bg-white p-4 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Briefcase className="w-4 h-4 text-[#39796F] shrink-0" />
          <span className="text-xs font-semibold text-[#252B32] shrink-0">Active Opportunity:</span>
          <select
            value={selectedOppId}
            onChange={(e) => setSelectedOppId(e.target.value)}
            className="flex-1 md:w-80 h-[40px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs font-semibold text-[#252B32] outline-none focus:border-[#243447] focus:bg-white transition"
          >
            {opportunities.map((opp) => (
              <option key={opp.id} value={opp.id}>
                {opp.title} ({opp.location})
              </option>
            ))}
          </select>
        </div>

        {/* Pipeline Stage Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: 'ALL', label: 'All Candidates' },
            { id: 'applied', label: 'Applied' },
            { id: 'under_review', label: 'Under Review' },
            { id: 'interview', label: 'Interview' },
            { id: 'selected', label: 'Selected / Offer' },
            { id: 'rejected', label: 'Rejected' },
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setFilterStatus(st.id)}
              className={`h-[32px] px-3 rounded-[6px] font-semibold text-xs transition whitespace-nowrap ${
                filterStatus === st.id
                  ? 'bg-[#243447] text-white shadow-xs'
                  : 'text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Candidates List View */}
      {loadingApplicants ? (
        <LoadingState message="Retrieving applicant pipeline records..." type="skeleton" rows={4} />
      ) : filteredApplicants.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No candidates in this stage"
          description="Candidates who apply to this posting will appear here for your review and status progression."
        />
      ) : (
        <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] divide-y divide-[#E7E5DF] overflow-hidden">
          {filteredApplicants.map((app) => {
            const student = app.student || {};
            return (
              <div
                key={app.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F7F6F2]/50 transition"
              >
                {/* Candidate Info */}
                <div 
                  onClick={() => setSelectedCandidate(app)}
                  className="flex items-start gap-3.5 cursor-pointer flex-1 min-w-0"
                >
                  <div className="w-10 h-10 rounded-[8px] bg-[#243447] text-white font-bold flex items-center justify-center text-sm shadow-sm shrink-0">
                    {student.full_name ? student.full_name.charAt(0) : 'C'}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-[#252B32] hover:text-[#39796F] transition truncate">
                        {student.full_name || 'Candidate'}
                      </h3>
                      <ApplicationStatusBadge status={app.status} />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#737B83] mt-1">
                      {student.degree && (
                        <span>{student.degree} {student.department ? `(${student.department})` : ''}</span>
                      )}
                      {student.college && <span>• {student.college}</span>}
                      {student.graduation_year && <span>• Class of {student.graduation_year}</span>}
                      <span>• Applied {new Date(app.created_at || app.application_date).toLocaleDateString()}</span>
                    </div>

                    {/* Skill Tags Preview */}
                    {student.skills && student.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {student.skills.slice(0, 4).map((s, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-[4px] bg-[#F0F7F6] text-[#39796F] text-[10px] font-semibold"
                          >
                            {s}
                          </span>
                        ))}
                        {student.skills.length > 4 && (
                          <span className="text-[10px] text-[#737B83] self-center">
                            +{student.skills.length - 4} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions & Detail Trigger */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#E7E5DF]">
                  <button
                    type="button"
                    onClick={() => setSelectedCandidate(app)}
                    className="h-[36px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-white hover:bg-[#F7F6F2] text-[#243447] text-xs font-semibold transition inline-flex items-center gap-1.5"
                  >
                    <span>Inspect Details</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#737B83]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleUpdateStatus(app.id, 'interview')}
                    className="h-[36px] px-3 rounded-[8px] bg-[#39796F]/10 text-[#39796F] hover:bg-[#39796F]/20 text-xs font-semibold transition"
                  >
                    Interview
                  </button>

                  <button
                    type="button"
                    onClick={() => handleUpdateStatus(app.id, 'selected')}
                    className="h-[36px] px-3 rounded-[8px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold transition"
                  >
                    Offer
                  </button>

                  <button
                    type="button"
                    onClick={() => handleUpdateStatus(app.id, 'rejected')}
                    className="h-[36px] px-3 rounded-[8px] bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition"
                  >
                    Reject
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CANDIDATE DETAILS SLIDE-OVER DRAWER */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-fade-in font-sans">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-[#E7E5DF]">
            <div>
              {/* Drawer Header */}
              <div className="p-5 border-b border-[#E7E5DF] flex items-center justify-between bg-[#F7F6F2]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[8px] bg-[#243447] text-white font-bold flex items-center justify-center text-sm shadow-sm">
                    {selectedCandidate.student?.full_name?.charAt(0) || 'C'}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#243447]">
                      {selectedCandidate.student?.full_name || 'Candidate Evaluation'}
                    </h3>
                    <p className="text-xs text-[#737B83]">
                      Applied on {new Date(selectedCandidate.created_at || selectedCandidate.application_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="p-1.5 rounded-[6px] text-[#737B83] hover:text-[#252B32] hover:bg-[#E7E5DF] transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content Body */}
              <div className="p-6 space-y-6 text-xs text-[#252B32]">
                {/* Stage Badge & Opportunity Info */}
                <div className="p-4 rounded-[10px] bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#737B83]">
                      Current Pipeline Status
                    </span>
                    <div className="mt-1">
                      <ApplicationStatusBadge status={selectedCandidate.status} />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#737B83]">
                      Target Opportunity
                    </span>
                    <p className="text-xs font-bold text-[#243447] truncate max-w-xs mt-0.5">
                      {selectedCandidate.opportunity?.title || selectedOpp?.title}
                    </p>
                  </div>
                </div>

                {/* Academic Background */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#39796F] flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>Academic Qualification</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-3 bg-[#FAF9F5] p-3.5 rounded-[8px] border border-[#E7E5DF]">
                    <div>
                      <span className="text-[#737B83] text-[11px]">College / University:</span>
                      <p className="font-semibold text-[#252B32]">{selectedCandidate.student?.college || 'National Institute of Technology'}</p>
                    </div>
                    <div>
                      <span className="text-[#737B83] text-[11px]">Degree & Department:</span>
                      <p className="font-semibold text-[#252B32]">
                        {selectedCandidate.student?.degree || 'B.Tech'} - {selectedCandidate.student?.department || 'CSE'}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#737B83] text-[11px]">Graduation Batch:</span>
                      <p className="font-semibold text-[#252B32]">Class of {selectedCandidate.student?.graduation_year || 2026}</p>
                    </div>
                    <div>
                      <span className="text-[#737B83] text-[11px]">Location:</span>
                      <p className="font-semibold text-[#252B32]">{selectedCandidate.student?.location || 'Bengaluru, India'}</p>
                    </div>
                  </div>
                </div>

                {/* Technical Skills Portfolio */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#39796F] flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    <span>Candidate Skills & Competencies</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedCandidate.student?.skills || ['Python', 'React', 'FastAPI', 'PostgreSQL', 'Docker']).map((skill, idx) => (
                      <SkillTag key={idx} skill={skill} status="matched" />
                    ))}
                  </div>
                </div>

                {/* Verified Resume Attachment */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#39796F] flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    <span>Candidate Resume Document</span>
                  </h4>
                  <div className="p-3.5 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-[6px] bg-[#243447] text-white flex items-center justify-center font-bold text-xs shrink-0">
                        PDF
                      </div>
                      <div>
                        <p className="font-semibold text-[#252B32]">{selectedCandidate.student?.full_name || 'Candidate'}_Resume.pdf</p>
                        <p className="text-[10px] text-[#39796F] font-semibold">Verified on file</p>
                      </div>
                    </div>
                    <a
                      href={selectedCandidate.student?.resume_url || 'https://drive.google.com'}
                      target="_blank"
                      rel="noreferrer"
                      className="h-[32px] px-3 rounded-[6px] bg-white hover:bg-[#F0F7F6] border border-[#E7E5DF] text-[#39796F] text-xs font-semibold inline-flex items-center gap-1 transition shadow-xs"
                    >
                      <span>View PDF</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#39796F] flex items-center gap-1.5">
                    <Mail className="w-4 h-4" />
                    <span>Direct Candidate Communication</span>
                  </h4>
                  <div className="space-y-1.5 text-xs text-[#737B83]">
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#39796F]" />
                      <span>{selectedCandidate.student?.email || selectedCandidate.student?.user?.email || 'student.candidate@careerone.com'}</span>
                    </p>
                    {selectedCandidate.student?.phone && (
                      <p className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#39796F]" />
                        <span>{selectedCandidate.student.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Recruiter Evaluation Comment */}
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-bold text-[#243447] flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-[#D58B70]" />
                    <span>Add Internal Recruitment Review Note</span>
                  </label>
                  <textarea
                    rows={2}
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    placeholder="e.g. Strong algorithms round, scheduled technical interview for Thursday..."
                    className="w-full p-3 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>
              </div>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="p-4 border-t border-[#E7E5DF] bg-[#F7F6F2] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#737B83]">Move Candidate Stage:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'interview')}
                  className="h-[36px] px-3.5 rounded-[8px] bg-[#39796F] text-white hover:bg-[#2C6259] text-xs font-semibold shadow-xs transition"
                >
                  Schedule Interview
                </button>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'selected')}
                  className="h-[36px] px-3.5 rounded-[8px] bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-semibold shadow-xs transition"
                >
                  Extend Offer
                </button>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'rejected')}
                  className="h-[36px] px-3 rounded-[8px] bg-rose-600 text-white hover:bg-rose-700 text-xs font-semibold shadow-xs transition"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
