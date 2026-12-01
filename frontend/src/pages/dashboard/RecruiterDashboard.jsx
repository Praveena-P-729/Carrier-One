import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Briefcase, 
  Users, 
  Globe, 
  Mail, 
  Phone, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Plus, 
  X, 
  Loader2,
  Sparkles,
  ExternalLink,
  ArrowRight,
  SlidersHorizontal,
  Compass
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { recruiterService } from '../../services/recruiterService';

export const RecruiterDashboard = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await recruiterService.getProfile();
      if (res.success) {
        setProfile(res.profile);
        setEditFormData(res.profile);
      }
    } catch (err) {
      console.error('Failed to fetch recruiter profile:', err);
      setError('Unable to load recruiter workspace.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await recruiterService.updateProfile(editFormData);
      if (res.success) {
        setProfile(res.profile);
        setSaveSuccess(true);
        refreshUser();
        setTimeout(() => {
          setSaveSuccess(false);
          setIsEditing(false);
        }, 1000);
      }
    } catch (err) {
      console.error('Recruiter update error:', err);
      alert('Failed to update recruiter profile: ' + (err.response?.data?.detail || err.message));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#39796F]" />
        <p className="text-xs font-medium text-[#737B83]">Loading recruiter workspace...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ── 1. Welcome Card ── */}
      <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#FAF3F0] text-[#D58B70] text-xs font-semibold mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Hiring Team Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#243447] tracking-tight">
              {profile?.full_name || user?.full_name}
            </h1>
            <p className="text-xs sm:text-sm text-[#737B83] mt-1">
              {profile?.job_title ? `${profile.job_title} • ` : ''}{profile?.organization_name || 'Organization'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/recruiter/post-opportunity"
              className="h-[42px] px-5 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-sm font-semibold transition shadow-[0_1px_2px_rgba(36,52,71,0.02)] inline-flex items-center gap-2"
            >
              <Plus className="w-3.5 h-3.5 text-[#D58B70]" />
              <span>Post Opportunity</span>
            </Link>

            <Link
              to="/recruiter/pipeline"
              className="h-[42px] px-5 rounded-[8px] bg-[#39796F] hover:bg-[#2F645C] text-white text-sm font-semibold transition shadow-[0_1px_2px_rgba(57,121,111,0.02)] inline-flex items-center gap-2"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Candidate Pipeline</span>
            </Link>

            <button
              onClick={() => { setEditFormData(profile || {}); setIsEditing(true); }}
              className="h-[42px] px-5 rounded-[8px] bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] hover:border-[#D0CFC9] text-[#252B32] text-sm font-semibold transition shadow-[0_1px_2px_rgba(36,52,71,0.02)] inline-flex items-center gap-2"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#737B83]" />
              <span>Update Details</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── 2. Three Metric Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Verification Status Card */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#737B83] mb-1">
              <span className="font-semibold">Verification Status</span>
              <ShieldCheck className="w-4 h-4 text-[#39796F]" />
            </div>
            <div className="text-xl font-bold text-[#243447] mt-1">
              {user?.is_verified ? 'Verified Employer' : 'Active Account'}
            </div>
            <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
              Work domain verified: <span className="font-mono text-[#252B32]">@{profile?.work_email?.split('@')[1] || 'domain.com'}</span>
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E7E5DF] text-[11px] font-semibold text-[#39796F] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#39796F]"></span>
            <span>Hiring privileges enabled</span>
          </div>
        </div>

        {/* Opportunity Management */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#737B83] font-semibold block">Opportunity Studio</span>
            <div className="text-xl font-bold text-[#243447] mt-1">Active Roles</div>
            <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
              Create internship and graduate postings with custom eligibility criteria.
            </p>
          </div>
          <Link
            to="/recruiter/post-opportunity"
            className="mt-4 pt-3 border-t border-[#E7E5DF] text-xs font-semibold text-[#39796F] hover:underline flex items-center gap-1"
          >
            <span>Create new listing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Applicant Management */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#737B83] font-semibold block">Candidate Pipeline</span>
            <div className="text-xl font-bold text-[#243447] mt-1">Applications & Funnel</div>
            <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
              Review pre-screened student applicants and advance candidates through interview stages.
            </p>
          </div>
          <Link
            to="/recruiter/pipeline"
            className="mt-4 pt-3 border-t border-[#E7E5DF] text-xs font-semibold text-[#39796F] hover:underline flex items-center gap-1"
          >
            <span>Open pipeline kanban</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ── 3. Recruiter & Organization Profile Information ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recruiter Details */}
        <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
            <div>
              <h2 className="text-base font-bold text-[#243447]">Recruiter Contact</h2>
              <p className="text-xs text-[#737B83]">Point of contact for university relationships</p>
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] transition"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Full Name</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.full_name}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Designation</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.job_title}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Official Email</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.work_email}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Contact Phone</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.phone || 'Not provided'}</p>
            </div>
          </div>
        </div>

        {/* Organization Details */}
        <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
            <div>
              <h2 className="text-base font-bold text-[#243447]">Organization Profile</h2>
              <p className="text-xs text-[#737B83]">Entity profile displayed to applicants</p>
            </div>
            <Building2 className="w-4 h-4 text-[#39796F]" />
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <span className="font-semibold text-[#737B83] block mb-0.5">Organization Name</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.organization_name}</p>
            </div>

            <div>
              <span className="font-semibold text-[#737B83] block mb-0.5">Corporate Website</span>
              {profile?.organization_website ? (
                <a
                  href={profile.organization_website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#39796F] hover:underline inline-flex items-center gap-1"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{profile.organization_website}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <p className="text-xs text-[#737B83] italic">No website provided</p>
              )}
            </div>

            <div>
              <span className="font-semibold text-[#737B83] block mb-1">Entity Verification</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-[11px] font-semibold bg-[#F0F7F6] text-[#39796F] border border-[#DCEEED]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Entity Database Record</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── EDIT MODAL ── */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-xl max-w-lg w-full p-6 sm:p-7">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF] mb-5">
              <div>
                <h3 className="text-base font-bold text-[#243447]">Update Recruiter Details</h3>
                <p className="text-xs text-[#737B83]">Synchronized immediately with PostgreSQL</p>
              </div>
              <button onClick={() => setIsEditing(false)} className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]">
                <X className="w-4 h-4" />
              </button>
            </div>

            {saveSuccess && (
              <div className="mb-4 p-3 rounded-[8px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#39796F]" />
                <span>Recruiter profile updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={editFormData.full_name || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, full_name: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={editFormData.job_title || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, job_title: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Organization / Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={editFormData.organization_name || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, organization_name: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Organization Website
                </label>
                <input
                  type="url"
                  value={editFormData.organization_website || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, organization_website: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                  placeholder="https://company.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={editFormData.phone || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E7E5DF]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="h-[42px] px-5 text-xs font-semibold text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] rounded-[8px] border border-[#E7E5DF] transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-[42px] px-6 bg-[#243447] hover:bg-[#1D2A3A] text-white rounded-[8px] text-xs font-semibold transition flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
