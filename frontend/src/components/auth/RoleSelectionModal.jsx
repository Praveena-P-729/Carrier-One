import React, { useState } from 'react';
import { GraduationCap, Building2, CheckCircle2, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function RoleSelectionModal({
  isOpen,
  onClose,
  onboardingToken,
  userData,
}) {
  const [selectedRole, setSelectedRole] = useState('student'); // 'student' | 'recruiter'
  const [formData, setFormData] = useState({
    college: '',
    degree: 'B.Tech',
    department: 'Computer Science',
    graduation_year: 2026,
    job_title: '',
    organization_name: '',
    organization_website: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { googleOnboard } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        onboarding_token: onboardingToken,
        role: selectedRole,
        ...(selectedRole === 'student'
          ? {
              college: formData.college.trim(),
              degree: formData.degree.trim(),
              department: formData.department.trim(),
              graduation_year: parseInt(formData.graduation_year) || 2026,
            }
          : {
              job_title: formData.job_title.trim() || 'Talent Acquisition',
              organization_name: formData.organization_name.trim() || 'TechCorp Global',
              organization_website: formData.organization_website.trim() || undefined,
            }),
      };

      const res = await googleOnboard(payload);
      if (res.access_token) {
        onClose();
        if (selectedRole === 'student') {
          navigate('/student/dashboard', { replace: true });
        } else {
          navigate('/recruiter/dashboard', { replace: true });
        }
      }
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Onboarding failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-[12px] shadow-lg border border-[#E7E5DF] overflow-hidden text-[#252B32]">
        {/* Header */}
        <div className="px-6 py-5 bg-[#243447] text-white text-center">
          <div className="w-10 h-10 rounded-[8px] bg-white/10 flex items-center justify-center mx-auto mb-2 text-sm font-semibold text-white">
            C1
          </div>
          <h2 className="text-xl font-bold tracking-tight">Welcome to CareerOne</h2>
          <p className="text-xs text-white/70 mt-1">
            Hi {userData?.name || 'there'}, select your account type to personalize your experience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-[8px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#C27357] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-[#D58B70]" />
              <span>{error}</span>
            </div>
          )}

          {/* Role Choice Cards */}
          <div>
            <label className="block text-xs font-semibold text-[#737B83] mb-2">
              I am joining CareerOne as a:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('student')}
                className={`p-3.5 rounded-[12px] border text-left transition-all ${
                  selectedRole === 'student'
                    ? 'border-[#39796F] bg-[#F0F7F6] ring-1 ring-[#39796F]'
                    : 'border-[#E7E5DF] bg-white hover:border-[#C3CFDD]'
                }`}
              >
                <div className="w-8 h-8 rounded-[8px] bg-white border border-[#DCEEED] text-[#39796F] flex items-center justify-center mb-2">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="font-semibold text-xs sm:text-sm text-[#243447]">Student</div>
                <div className="text-[11px] text-[#737B83] mt-0.5">Explore jobs & internships</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('recruiter')}
                className={`p-3.5 rounded-[12px] border text-left transition-all ${
                  selectedRole === 'recruiter'
                    ? 'border-[#39796F] bg-[#F0F7F6] ring-1 ring-[#39796F]'
                    : 'border-[#E7E5DF] bg-white hover:border-[#C3CFDD]'
                }`}
              >
                <div className="w-8 h-8 rounded-[8px] bg-white border border-[#DCEEED] text-[#39796F] flex items-center justify-center mb-2">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="font-semibold text-xs sm:text-sm text-[#243447]">Hiring Team</div>
                <div className="text-[11px] text-[#737B83] mt-0.5">Post jobs & hire candidates</div>
              </button>
            </div>
          </div>

          {/* Student Fields */}
          {selectedRole === 'student' ? (
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">College or University *</label>
                <input
                  type="text"
                  required
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="e.g. National Institute of Technology"
                  className="w-full h-[42px] px-3 rounded-[8px] border border-[#E7E5DF] text-xs focus:outline-none focus:border-[#39796F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">Degree</label>
                  <input
                    type="text"
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    placeholder="B.Tech, MCA, etc."
                    className="w-full h-[42px] px-3 rounded-[8px] border border-[#E7E5DF] text-xs focus:outline-none focus:border-[#39796F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1">Graduation Year</label>
                  <input
                    type="number"
                    value={formData.graduation_year}
                    onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                    placeholder="2026"
                    className="w-full h-[42px] px-3 rounded-[8px] border border-[#E7E5DF] text-xs focus:outline-none focus:border-[#39796F]"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Recruiter Fields */
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">Company / Organization Name *</label>
                <input
                  type="text"
                  required
                  value={formData.organization_name}
                  onChange={(e) => setFormData({ ...formData, organization_name: e.target.value })}
                  placeholder="e.g. TechCorp Solutions"
                  className="w-full h-[42px] px-3 rounded-[8px] border border-[#E7E5DF] text-xs focus:outline-none focus:border-[#39796F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1">Designation / Role Title *</label>
                <input
                  type="text"
                  required
                  value={formData.job_title}
                  onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                  placeholder="e.g. Talent Acquisition Lead"
                  className="w-full h-[42px] px-3 rounded-[8px] border border-[#E7E5DF] text-xs focus:outline-none focus:border-[#39796F]"
                />
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Configuring Profile...</span>
                </>
              ) : (
                <>
                  <span>Complete Setup & Enter Dashboard</span>
                  <ArrowRight className="w-4 h-4 text-[#D58B70]" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
