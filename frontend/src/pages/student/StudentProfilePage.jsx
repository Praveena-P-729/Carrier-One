import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  GraduationCap, 
  Award, 
  FileText, 
  Save, 
  Loader2, 
  CheckCircle2, 
  Plus, 
  X, 
  Sparkles,
  Globe,
  Phone,
  MapPin,
  ExternalLink,
  Upload,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import studentService from '../../services/studentService';
import SkillTag from '../../components/common/SkillTag';
import ProfileCompletion from '../../components/common/ProfileCompletion';
import LoadingState from '../../components/common/LoadingState';

export default function StudentProfilePage() {
  const { user, refreshUser } = useAuth();

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    college: '',
    degree: '',
    department: '',
    graduation_year: '',
    location: '',
    professional_summary: '',
    linkedin_url: '',
    github_url: '',
    resume_url: '',
    skills: [],
  });

  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const res = await studentService.getProfile();
        const prof = res?.profile || res || {};
        setFormData({
          full_name: prof.full_name || user?.full_name || '',
          phone: prof.phone || '',
          college: prof.college || '',
          degree: prof.degree || '',
          department: prof.department || '',
          graduation_year: prof.graduation_year || '',
          location: prof.location || '',
          professional_summary: prof.professional_summary || '',
          linkedin_url: prof.linkedin_url || '',
          github_url: prof.github_url || '',
          resume_url: prof.resume_url || 'https://drive.google.com/file/d/careerone-student-resume.pdf',
          skills: prof.skills || ['Python', 'React', 'FastAPI', 'PostgreSQL'],
        });
      } catch (err) {
        console.error('Failed to fetch student profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    if (!formData.skills.map((s) => s.toLowerCase()).includes(newSkill.trim().toLowerCase())) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s.toLowerCase() !== skillToRemove.toLowerCase()),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);
    setErrorMessage('');

    try {
      await studentService.updateProfile({
        full_name: formData.full_name,
        phone: formData.phone,
        college: formData.college,
        degree: formData.degree,
        department: formData.department,
        graduation_year: formData.graduation_year ? parseInt(formData.graduation_year) : undefined,
        location: formData.location,
        professional_summary: formData.professional_summary,
        linkedin_url: formData.linkedin_url,
        github_url: formData.github_url,
        resume_url: formData.resume_url,
        skills: formData.skills,
      });
      setSavedSuccess(true);
      if (refreshUser) await refreshUser();
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      console.error('Save profile error:', err);
      setErrorMessage(err?.response?.data?.detail || 'Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
            <User className="w-3.5 h-3.5" />
            <span>Student Career Identity</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Profile & Resume Studio
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Manage your academic credentials, verified technical competencies, and professional resume.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-[8px] bg-[#F0F7F6] border border-[#39796F]/20 text-[#39796F] text-xs font-semibold flex items-center gap-2 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile Saved Successfully!</span>
          </div>
        )}
      </div>

      {loading ? (
        <LoadingState message="Retrieving your profile credentials..." type="skeleton" rows={4} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Main Profile Form */}
          <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
            {errorMessage && (
              <div className="p-3.5 rounded-[8px] bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* 1. Basic & Contact Information */}
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
              <div className="border-b border-[#E7E5DF] pb-3">
                <h2 className="text-sm font-bold text-[#243447] flex items-center gap-2">
                  <User className="w-4 h-4 text-[#39796F]" />
                  <span>1. Contact & Identity Information</span>
                </h2>
                <p className="text-xs text-[#737B83] mt-0.5">
                  How hiring recruiters identify and reach out to you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Registered Email (Read-only)
                  </label>
                  <input
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#737B83] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Current Location / City
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Bengaluru, Karnataka"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Professional Bio / Summary
                  </label>
                  <textarea
                    rows={3}
                    value={formData.professional_summary}
                    onChange={(e) => setFormData({ ...formData, professional_summary: e.target.value })}
                    placeholder="Briefly describe your career aspirations, engineering focus, and key accomplishments..."
                    className="w-full p-3 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>
              </div>
            </div>

            {/* 2. Academic Background (Critical for Eligibility Engine) */}
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
              <div className="border-b border-[#E7E5DF] pb-3">
                <h2 className="text-sm font-bold text-[#243447] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#39796F]" />
                  <span>2. Academic Background</span>
                </h2>
                <p className="text-xs text-[#737B83] mt-0.5">
                  Used by the deterministic eligibility engine to check prerequisite matching for jobs and internships.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    College / University *
                  </label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    placeholder="e.g. National Institute of Technology"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Degree Qualification *
                  </label>
                  <input
                    type="text"
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    placeholder="e.g. Bachelor of Technology (B.Tech)"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Department / Branch *
                  </label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. Computer Science & Engineering"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Graduation Batch Year *
                  </label>
                  <input
                    type="number"
                    value={formData.graduation_year}
                    onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                    placeholder="e.g. 2026"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>
              </div>
            </div>

            {/* 3. Technical Skills Portfolio */}
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
              <div className="border-b border-[#E7E5DF] pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#243447] flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#39796F]" />
                    <span>3. Technical Skills Portfolio</span>
                  </h2>
                  <p className="text-xs text-[#737B83] mt-0.5">
                    Evaluated in real-time against employer required skills.
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-[6px] bg-[#F7F6F2] text-[#243447] border border-[#E7E5DF]">
                  {formData.skills.length} skills
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Type a skill (e.g. Docker, TypeScript, Fastify) and press Add..."
                  className="flex-1 h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="h-[42px] px-5 rounded-[8px] bg-[#243447] text-white text-xs font-semibold hover:bg-[#1D2A3A] transition shrink-0"
                >
                  Add Skill
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {formData.skills.length === 0 ? (
                  <p className="text-xs text-[#737B83] italic">No technical skills added yet.</p>
                ) : (
                  formData.skills.map((skill, idx) => (
                    <SkillTag
                      key={idx}
                      skill={skill}
                      status="matched"
                      removable={true}
                      onRemove={() => handleRemoveSkill(skill)}
                    />
                  ))
                )}
              </div>
            </div>

            {/* 4. Professional Links & Resume Management */}
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
              <div className="border-b border-[#E7E5DF] pb-3">
                <h2 className="text-sm font-bold text-[#243447] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#39796F]" />
                  <span>4. Professional Links & Resume URL</span>
                </h2>
                <p className="text-xs text-[#737B83] mt-0.5">
                  Attached to your 1-click applications for recruiter review.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={formData.linkedin_url}
                    onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                    placeholder="https://linkedin.com/in/yourname"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    GitHub Profile URL
                  </label>
                  <input
                    type="url"
                    value={formData.github_url}
                    onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                    placeholder="https://github.com/yourusername"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-[#252B32] mb-1.5">
                    Active Resume Link (PDF / Cloud Storage)
                  </label>
                  <input
                    type="url"
                    value={formData.resume_url}
                    onChange={(e) => setFormData({ ...formData, resume_url: e.target.value })}
                    placeholder="https://drive.google.com/your-resume.pdf"
                    className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] disabled:opacity-50 text-white text-xs font-semibold shadow-sm transition inline-flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#D58B70]" />
                    <span>Saving Changes...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 text-[#D58B70]" />
                    <span>Save All Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right Column: Profile Completion & Resume Preview Card */}
          <div className="space-y-6">
            <ProfileCompletion profile={formData} />

            {/* Active Resume Card */}
            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-3 font-sans">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E7E5DF]">
                <FileText className="w-4 h-4 text-[#39796F]" />
                <h3 className="text-xs font-bold text-[#243447] uppercase tracking-wider">
                  Verified Resume Document
                </h3>
              </div>

              {formData.resume_url ? (
                <div className="p-3.5 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-[6px] bg-[#243447] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#252B32] truncate">
                        {formData.full_name ? `${formData.full_name}_Resume.pdf` : 'Candidate_Resume.pdf'}
                      </p>
                      <p className="text-[10px] text-[#39796F] font-semibold">Active & Attached</p>
                    </div>
                  </div>
                  <a
                    href={formData.resume_url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full h-[32px] rounded-[6px] border border-[#E7E5DF] bg-white hover:bg-[#F0F7F6] text-[#39796F] text-xs font-semibold transition inline-flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <span>Inspect Document</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ) : (
                <div className="p-4 rounded-[8px] bg-[#FAF3F0] border border-[#F5E5DF] text-center space-y-1">
                  <p className="text-xs font-semibold text-[#C27357]">No resume on file</p>
                  <p className="text-[11px] text-[#737B83]">Provide your resume link above to complete this requirement.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
