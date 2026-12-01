import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Edit3, 
  CheckCircle2, 
  Bookmark, 
  FileText, 
  Briefcase, 
  Plus, 
  X, 
  Loader2, 
  AlertCircle,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Globe,
  Code2,
  Search,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';

export const StudentDashboard = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardSearch, setDashboardSearch] = useState('');

  // Edit Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Skill input in modal
  const [newSkill, setNewSkill] = useState('');

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await studentService.getProfile();
      if (res.success) {
        setProfile(res.profile);
        setEditFormData(res.profile);
      }
    } catch (err) {
      console.error('Failed to fetch student profile:', err);
      setError('Unable to load profile data from backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Compute profile completion percentage
  const calculateCompletion = () => {
    if (!profile) return 0;
    const fields = [
      profile.full_name,
      profile.college,
      profile.degree,
      profile.department,
      profile.graduation_year,
      profile.phone,
      profile.location,
      profile.professional_summary,
      profile.skills && profile.skills.length > 0 ? 'skills' : null,
      profile.linkedin_url,
      profile.github_url,
    ];
    const filled = fields.filter((f) => !!f).length;
    return Math.round((filled / fields.length) * 100);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await studentService.updateProfile(editFormData);
      if (res.success) {
        setProfile(res.profile);
        setSaveSuccess(true);
        refreshUser();
        setTimeout(() => {
          setSaveSuccess(false);
          setIsEditing(false);
        }, 1200);
      }
    } catch (err) {
      console.error('Update profile error:', err);
      alert('Failed to update profile: ' + (err.response?.data?.detail || err.message));
    } finally {
      setSaving(false);
    }
  };

  const addSkillToEdit = () => {
    if (!newSkill.trim()) return;
    const current = editFormData.skills || [];
    if (!current.includes(newSkill.trim())) {
      setEditFormData({ ...editFormData, skills: [...current, newSkill.trim()] });
    }
    setNewSkill('');
  };

  const removeSkillFromEdit = (skillToRemove) => {
    const updated = (editFormData.skills || []).filter((s) => s !== skillToRemove);
    setEditFormData({ ...editFormData, skills: updated });
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#39796F]" />
        <p className="text-xs font-medium text-[#737B83]">Loading student workspace...</p>
      </div>
    );
  }

  const completionPct = calculateCompletion();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (dashboardSearch.trim()) {
      navigate(`/explore?q=${encodeURIComponent(dashboardSearch.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <div className="space-y-6">
      {/* ── 1. Personalized Welcome Card ── */}
      <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#243447] tracking-tight">
              Welcome back, {profile?.full_name || user?.full_name}!
            </h1>
            <p className="text-xs sm:text-sm text-[#737B83] mt-1 max-w-xl">
              {profile?.degree ? `${profile.degree} in ${profile.department || 'Engineering'}` : 'Student Profile'} 
              {profile?.college ? ` • ${profile.college}` : ''}
              {profile?.graduation_year ? ` • Class of ${profile.graduation_year}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => { setEditFormData(profile || {}); setIsEditing(true); }}
              className="h-[42px] px-5 inline-flex items-center gap-2 rounded-[8px] text-sm font-semibold bg-[#243447] hover:bg-[#1D2A3A] text-white shadow-[0_1px_2px_rgba(36,52,71,0.02)] transition"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#D58B70]" />
              <span>Edit Profile</span>
            </button>
            <Link
              to="/student/applications"
              className="h-[42px] px-5 inline-flex items-center gap-2 rounded-[8px] text-sm font-semibold bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] hover:border-[#D0CFC9] text-[#252B32] transition shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
            >
              <FileText className="w-3.5 h-3.5 text-[#39796F]" />
              <span>Applications</span>
            </Link>
          </div>
        </div>

        {/* ── 2. Integrated Job Search Section ── */}
        <form onSubmit={handleSearchSubmit} className="mt-5 pt-4 border-t border-[#E7E5DF] flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
            <input
              type="text"
              value={dashboardSearch}
              onChange={(e) => setDashboardSearch(e.target.value)}
              placeholder="Search recommended jobs, internships, or technical skills (e.g. React, Python, Remote)..."
              className="w-full h-[42px] pl-10 pr-4 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] text-sm text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:bg-white transition"
            />
          </div>
          <button
            type="submit"
            className="h-[42px] px-6 rounded-[8px] bg-[#39796F] hover:bg-[#2F645C] text-white text-sm font-semibold transition shrink-0 inline-flex items-center justify-center shadow-[0_1px_2px_rgba(57,121,111,0.02)]"
          >
            Search Opportunities
          </button>
        </form>
      </div>

      {/* ── 3. Four Metrics Cards (Compact, clear headings, proportionate numbers) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Profile Readiness */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#737B83] mb-1">
              <span className="font-semibold">Profile Readiness</span>
              <span className="font-bold text-[#39796F]">{completionPct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#F7F6F2] overflow-hidden my-2 border border-[#E7E5DF]">
              <div
                className="h-full bg-[#39796F] transition-all duration-300 rounded-full"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <p className="text-[11px] text-[#737B83]">
              {completionPct === 100 
                ? 'Profile is 100% complete.' 
                : 'Add LinkedIn and summary to reach 100%.'}
            </p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="mt-3 text-xs font-semibold text-[#39796F] hover:underline text-left inline-flex items-center gap-1"
          >
            <span>Update profile</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Applications Funnel */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#737B83] font-semibold block">Application Funnel</span>
            <div className="text-xl sm:text-2xl font-bold text-[#243447] mt-1">Live Tracker</div>
            <p className="text-[11px] text-[#737B83] mt-1">
              Review interview schedules and stage updates.
            </p>
          </div>
          <Link
            to="/student/applications"
            className="mt-3 text-xs font-semibold text-[#39796F] hover:underline inline-flex items-center gap-1"
          >
            <span>View applications</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Opportunity Discovery */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#737B83] font-semibold block">Explore Hub</span>
            <div className="text-xl sm:text-2xl font-bold text-[#243447] mt-1">Open Positions</div>
            <p className="text-[11px] text-[#737B83] mt-1">
              Browse campus internships and full-time roles.
            </p>
          </div>
          <Link
            to="/explore"
            className="mt-3 text-xs font-semibold text-[#39796F] hover:underline inline-flex items-center gap-1"
          >
            <span>Browse all</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Verified Skills */}
        <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#737B83] font-semibold block">Skills Matrix</span>
            <div className="text-xl sm:text-2xl font-bold text-[#243447] mt-1">
              {profile?.skills?.length || 0} Skills
            </div>
            <p className="text-[11px] text-[#737B83] mt-1">
              Used for deterministic eligibility match.
            </p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="mt-3 text-xs font-semibold text-[#39796F] hover:underline text-left inline-flex items-center gap-1"
          >
            <span>Manage skills</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* ── 4. Academic Details & Skills Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal & Academic Summary */}
        <div className="lg:col-span-2 p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
            <div>
              <h2 className="text-base font-bold text-[#243447]">Academic & Contact Information</h2>
              <p className="text-xs text-[#737B83]">Verified credentials evaluated during opportunity application</p>
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] transition"
              title="Edit Profile"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Full Name</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.full_name || 'Not provided'}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Registered Email</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.email || user?.email}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">College / University</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.college || 'Not provided'}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Degree & Department</span>
              <p className="text-sm font-semibold text-[#243447]">
                {profile?.degree ? `${profile.degree} - ${profile.department || 'N/A'}` : 'Not provided'}
              </p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Graduation Batch</span>
              <p className="text-sm font-semibold text-[#243447]">
                {profile?.graduation_year ? `Class of ${profile.graduation_year}` : 'Not provided'}
              </p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Phone Number</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.phone || 'Not provided'}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">Location</span>
              <p className="text-sm font-semibold text-[#243447]">{profile?.location || 'Not provided'}</p>
            </div>

            <div>
              <span className="font-medium text-[#737B83] block mb-0.5">External Links</span>
              <div className="flex items-center gap-3 mt-1">
                {profile?.linkedin_url ? (
                  <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="text-[#39796F] hover:underline inline-flex items-center gap-1 font-medium">
                    <Globe className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                ) : <span className="text-[#737B83] italic">No LinkedIn</span>}

                {profile?.github_url ? (
                  <a href={profile.github_url} target="_blank" rel="noreferrer" className="text-[#252B32] hover:underline inline-flex items-center gap-1 font-medium">
                    <Code2 className="w-3.5 h-3.5" /> GitHub
                  </a>
                ) : <span className="text-[#737B83] italic">No GitHub</span>}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E7E5DF]">
            <span className="font-medium text-[#737B83] block mb-1 text-xs">Professional Summary</span>
            <p className="text-xs sm:text-sm text-[#252B32] leading-relaxed bg-[#F7F6F2] p-3.5 rounded-[10px] border border-[#E7E5DF]">
              {profile?.professional_summary || 'No professional summary added yet. Click "Edit Profile" to summarize your engineering projects, academic coursework, and career goals.'}
            </p>
          </div>
        </div>

        {/* Technical Skills & Recommendations */}
        <div className="space-y-6">
          {/* Skills Matrix */}
          <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF] mb-3">
                <h2 className="text-base font-bold text-[#243447]">Technical Skills</h2>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F]">
                  {profile?.skills?.length || 0} Listed
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {profile?.skills && profile.skills.length > 0 ? (
                  profile.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-[6px] text-xs font-semibold bg-[#F0F7F6] text-[#39796F] border border-[#DCEEED]"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <div className="py-4 text-center text-[#737B83] text-xs italic w-full">
                    No skills added yet. Add your core tech stack.
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-5 w-full h-[38px] rounded-[8px] border border-[#E7E5DF] text-xs font-semibold text-[#252B32] hover:bg-[#F7F6F2] hover:border-[#D0CFC9] transition flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-[#39796F]" />
              <span>Add or Edit Skills</span>
            </button>
          </div>

          {/* Skill Development Suggestions */}
          <div className="p-5 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737B83]">
              Recommended Skill Upgrades
            </h3>
            <p className="text-xs text-[#737B83]">
              Based on verified recruiter criteria across active postings:
            </p>
            <div className="space-y-2 text-xs">
              {[
                { name: 'FastAPI & RESTful APIs', role: 'Backend & Cloud' },
                { name: 'React 19 & Tailwind CSS', role: 'Frontend & UI' },
                { name: 'PostgreSQL & Indexing', role: 'Data & Architecture' },
                { name: 'Docker & CI/CD Actions', role: 'DevOps & Reliability' },
              ].map((rec, idx) => (
                <div key={idx} className="p-2.5 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-[#252B32] block">{rec.name}</span>
                    <span className="text-[10px] text-[#737B83]">{rec.role}</span>
                  </div>
                  <button
                    onClick={() => navigate(`/explore?q=${encodeURIComponent(rec.name.split(' ')[0])}`)}
                    className="text-[11px] font-semibold text-[#39796F] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View jobs</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E5DF] mb-5">
              <div>
                <h3 className="text-base font-bold text-[#243447]">Edit Student Profile</h3>
                <p className="text-xs text-[#737B83]">Updates are synchronized immediately to PostgreSQL</p>
              </div>
              <button
                onClick={() => setIsEditing(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {saveSuccess && (
              <div className="mb-4 p-3 rounded-[8px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#39796F]" />
                <span>Profile updated successfully in database!</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    Full Legal Name *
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    College / Institute Name
                  </label>
                  <input
                    type="text"
                    value={editFormData.college || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, college: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                    placeholder="e.g. National Institute of Technology"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    Degree
                  </label>
                  <input
                    type="text"
                    value={editFormData.degree || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, degree: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                    placeholder="e.g. B.Tech / B.E. / M.Sc"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    Department / Major
                  </label>
                  <input
                    type="text"
                    value={editFormData.department || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, department: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                    placeholder="e.g. Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    Graduation Year
                  </label>
                  <input
                    type="number"
                    value={editFormData.graduation_year || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, graduation_year: parseInt(e.target.value) || null })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                    placeholder="2026"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Location (City, Country)
                </label>
                <input
                  type="text"
                  value={editFormData.location || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                  className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                  placeholder="e.g. Bengaluru, India"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={editFormData.linkedin_url || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, linkedin_url: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={editFormData.github_url || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, github_url: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                    placeholder="https://github.com/username"
                  />
                </div>
              </div>

              {/* Skills Editor */}
              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Skills & Technologies
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkillToEdit(); } }}
                    placeholder="Type skill and press Add (e.g. React, Python)"
                    className="flex-1 h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={addSkillToEdit}
                    className="h-[42px] px-5 bg-[#243447] text-white rounded-[8px] text-xs font-semibold hover:bg-[#1D2A3A] transition"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2.5 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF]">
                  {editFormData.skills && editFormData.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-medium bg-[#F0F7F6] text-[#39796F] border border-[#DCEEED]"
                    >
                      <span>{s}</span>
                      <button type="button" onClick={() => removeSkillFromEdit(s)} className="text-[#737B83] hover:text-rose-500">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">
                  Professional Summary
                </label>
                <textarea
                  rows="3"
                  value={editFormData.professional_summary || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, professional_summary: e.target.value })}
                  className="w-full p-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                  placeholder="Summarize your engineering expertise and aspirations..."
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E7E5DF]">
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
                  className="h-[42px] px-6 bg-[#243447] hover:bg-[#1D2A3A] text-white rounded-[8px] text-xs font-semibold flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(36,52,71,0.02)] transition"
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

export default StudentDashboard;
