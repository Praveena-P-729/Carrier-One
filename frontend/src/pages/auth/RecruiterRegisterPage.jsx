import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Briefcase, 
  Phone, 
  Globe, 
  MapPin, 
  Users, 
  Layers, 
  Loader2, 
  AlertCircle, 
  ShieldCheck,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';
import GoogleAuthModal from '../../components/auth/GoogleAuthModal';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';

export const RecruiterRegisterPage = () => {
  const [formData, setFormData] = useState({
    // Personal Information
    full_name: '',
    work_email: '',
    password: '',
    confirm_password: '',
    job_title: '',
    phone: '',
    // Organization Information
    organization_name: '',
    organization_website: '',
    industry: 'Technology & Software',
    company_size: '51-200 employees',
    organization_location: '',
    organization_description: '',
    terms_consent: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [error, setError] = useState(null);

  const { recruiterRegister, googleLogin } = useAuth();
  const navigate = useNavigate();

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'Too short', color: 'bg-slate-200' };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (pwd.length >= 12) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) return { score: 1, label: 'Weak', color: 'bg-rose-500' };
    if (score <= 4) return { score: 2, label: 'Moderate', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(formData.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match.');
      return;
    }

    if (!formData.terms_consent) {
      setError('You must accept the terms of service to create an employer account.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        full_name: formData.full_name.trim(),
        work_email: formData.work_email.trim(),
        password: formData.password,
        confirm_password: formData.confirm_password,
        job_title: formData.job_title.trim(),
        phone: formData.phone.trim() || undefined,
        organization_name: formData.organization_name.trim(),
        organization_website: formData.organization_website.trim() || undefined,
        industry: formData.industry,
        company_size: formData.company_size,
        organization_location: formData.organization_location.trim() || undefined,
        organization_description: formData.organization_description.trim() || undefined,
        terms_consent: true,
      };

      const res = await recruiterRegister(payload);
      if (res.success) {
        navigate('/recruiter/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Recruiter registration error:', err);
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Registration failed. Please check your inputs.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    setError(null);
    setShowGoogleModal(true);
  };

  const handleGoogleSuccess = async (googleAuthData) => {
    const res = await googleLogin(googleAuthData);
    if (res.success) {
      navigate('/recruiter/dashboard', { replace: true });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-2xl w-full">
        {/* Handcrafted Clean White Card */}
        <div className="bg-white p-6 sm:p-8 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
          {/* Header */}
          <div className="text-center mb-6">
            <Logo size="md" showTagline={false} className="justify-center mb-3" />
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#D58B70] text-xs font-semibold mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>Hiring Team Registration</span>
            </div>
            <h1 className="text-2xl font-bold text-[#243447] tracking-tight">
              Create your hiring workspace
            </h1>
            <p className="text-xs text-[#737B83] mt-1.5 max-w-md mx-auto leading-relaxed">
              Set up your employer profile, link your enterprise, and start discovering verified student talent.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3.5 rounded-[8px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#C27357] text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D58B70]" />
              <span>{error}</span>
            </div>
          )}

          {/* Google Sign Up */}
          <div className="mb-6">
            <GoogleSignInButton
              portalType="recruiter"
              text="continue_with"
              shape="rectangular"
              width={380}
              onSuccess={handleGoogleSuccess}
              onError={(msg) => setError(msg)}
              onFallbackClick={handleGoogleSignUp}
              disabled={loading}
            />
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-[#E7E5DF] w-full" />
            <span className="bg-white px-3 text-[11px] uppercase tracking-wider text-[#737B83] font-semibold absolute">
              or enter organization details
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Recruiter Personal Details */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#243447] mb-3 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#39796F]" />
                <span>1. Recruiter Information</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="e.g. Priya Patel"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.work_email}
                    onChange={(e) => setFormData({ ...formData, work_email: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="name@company.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.job_title}
                    onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="e.g. Head of Talent Acquisition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Create Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full h-[42px] px-3.5 pr-10 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                      placeholder="Min 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B83] hover:text-[#252B32]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {formData.password && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-[#F7F6F2] border border-[#E7E5DF] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${strength.color} transition-all duration-300`}
                          style={{ width: `${(strength.score / 3) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-[#737B83]">{strength.label}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={formData.confirm_password}
                      onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                      className="w-full h-[42px] px-3.5 pr-10 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                      placeholder="Re-enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B83] hover:text-[#252B32]"
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Organization Profile */}
            <div className="pt-4 border-t border-[#E7E5DF]">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#243447] mb-3 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#39796F]" />
                <span>2. Organization Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Organization / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.organization_name}
                    onChange={(e) => setFormData({ ...formData, organization_name: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="e.g. TechCorp Global"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Company Website
                  </label>
                  <input
                    type="url"
                    value={formData.organization_website}
                    onChange={(e) => setFormData({ ...formData, organization_website: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="https://techcorp.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Industry Sector
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] focus:outline-none focus:border-[#39796F]"
                  >
                    <option value="Technology & Software">Technology & Software</option>
                    <option value="Finance & Banking">Finance & Banking</option>
                    <option value="Consulting & Analytics">Consulting & Analytics</option>
                    <option value="Healthcare & BioTech">Healthcare & BioTech</option>
                    <option value="Automotive & Hardware">Automotive & Hardware</option>
                    <option value="Education & Academic Research">Education & Academic Research</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Company Size
                  </label>
                  <select
                    value={formData.company_size}
                    onChange={(e) => setFormData({ ...formData, company_size: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] focus:outline-none focus:border-[#39796F]"
                  >
                    <option value="1-10 employees (Early Startup)">1-10 employees (Early Startup)</option>
                    <option value="11-50 employees (Growing Venture)">11-50 employees (Growing Venture)</option>
                    <option value="51-200 employees">51-200 employees</option>
                    <option value="201-1000 employees">201-1000 employees</option>
                    <option value="1000+ employees (Enterprise)">1000+ employees (Enterprise)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Organization Headquarters / Office Location
                  </label>
                  <input
                    type="text"
                    value={formData.organization_location}
                    onChange={(e) => setFormData({ ...formData, organization_location: e.target.value })}
                    className="w-full h-[42px] px-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="e.g. Bengaluru, India or Remote"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                    Brief Organization Overview
                  </label>
                  <textarea
                    rows="2"
                    value={formData.organization_description}
                    onChange={(e) => setFormData({ ...formData, organization_description: e.target.value })}
                    className="w-full p-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] transition"
                    placeholder="Describe your company mission, technical culture, and early-career recruitment programs..."
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Verification Notice */}
            <div className="p-3.5 rounded-[8px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#C27357] text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#D58B70]" />
              <span>
                To protect candidates from fraudulent job posts, new organizations undergo verification before postings go public. You can immediately configure your company profile upon registration.
              </span>
            </div>

            {/* Terms checkbox */}
            <div>
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#737B83]">
                <input
                  type="checkbox"
                  required
                  checked={formData.terms_consent}
                  onChange={(e) => setFormData({ ...formData, terms_consent: e.target.checked })}
                  className="rounded text-[#39796F] focus:ring-[#39796F] mt-0.5"
                />
                <span>
                  I confirm that I represent this organization and agree to CareerOne's{' '}
                  <span className="text-[#39796F] font-semibold underline">Recruiter Terms</span>{' '}
                  and Privacy Agreement.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-[42px] px-6 rounded-[8px] font-semibold text-xs sm:text-sm text-white bg-[#243447] hover:bg-[#1D2A3A] transition shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Registering Hiring Workspace...</span>
                </>
              ) : (
                <span>Register Hiring Team</span>
              )}
            </button>
          </form>

          {/* Existing Account Footer Link */}
          <div className="mt-5 text-center text-xs text-[#737B83] space-y-2">
            <div>
              Already have a recruiter account?{' '}
              <Link to="/recruiter/login" className="font-semibold text-[#39796F] hover:underline">
                Sign in to your hiring workspace
              </Link>
            </div>
            <div className="pt-2 border-t border-[#E7E5DF]">
              Looking for a job or internship?{' '}
              <Link to="/student/register" className="font-medium text-[#39796F] hover:underline">
                Register as a Student
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Google Auth Modal */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        portalType="recruiter"
        initialEmail={formData.work_email}
        initialName={formData.full_name}
        onSuccess={handleGoogleSuccess}
      />
    </div>
  );
};

export default RecruiterRegisterPage;
