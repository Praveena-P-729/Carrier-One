import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Phone, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Loader2, 
  AlertCircle, 
  CheckCircle2,
  Building2,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';
import GoogleAuthModal from '../../components/auth/GoogleAuthModal';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';

export const StudentRegisterPage = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    phone: '',
    college: '',
    degree: '',
    department: '',
    graduation_year: '',
    terms_consent: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [error, setError] = useState(null);

  const { studentRegister, googleLogin } = useAuth();
  const navigate = useNavigate();

  // Password strength calculation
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
      setError('You must accept the terms of service to create an account.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirm_password: formData.confirm_password,
        phone: formData.phone.trim() || undefined,
        college: formData.college.trim() || undefined,
        degree: formData.degree.trim() || undefined,
        department: formData.department.trim() || undefined,
        graduation_year: formData.graduation_year ? parseInt(formData.graduation_year) : undefined,
        terms_consent: true,
      };

      const res = await studentRegister(payload);
      if (res.success) {
        navigate('/student/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Student registration error:', err);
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
      navigate('/student/dashboard', { replace: true });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-xl w-full">
        {/* Handcrafted Clean White Card */}
        <div className="bg-white p-6 sm:p-8 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
          {/* Header */}
          <div className="text-center mb-6">
            <Logo size="md" showTagline={false} className="justify-center mb-3" />
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Registration</span>
            </div>
            <h1 className="text-2xl font-bold text-[#243447] tracking-tight">
              Create your student profile
            </h1>
            <p className="text-xs text-[#737B83] mt-1.5 max-w-sm mx-auto leading-relaxed">
              Discover verified internships and jobs tailored to your degree, batch, and skills.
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
          <div className="mb-5">
            <GoogleSignInButton
              portalType="student"
              text="continue_with"
              shape="rectangular"
              width={380}
              onSuccess={handleGoogleSuccess}
              onError={(msg) => setError(msg)}
              onFallbackClick={handleGoogleSignUp}
              disabled={loading}
            />
          </div>

          {/* OR Separator */}
          <div className="relative flex items-center justify-center mb-5">
            <div className="border-t border-[#E7E5DF] w-full" />
            <span className="bg-white px-3 text-[11px] uppercase tracking-wider text-[#737B83] font-semibold absolute">
              or enter account details
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full h-[42px] pl-10 pr-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-[42px] pl-10 pr-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="name@college.edu"
                  />
                </div>
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full h-[42px] pl-10 pr-10 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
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
                {/* Strength Meter */}
                {formData.password && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-[#F7F6F2] border border-[#E7E5DF] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${strength.color} transition-all duration-300`}
                        style={{ width: `${(strength.score / 3) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-[#737B83]">
                      {strength.label}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                  Confirm Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={formData.confirm_password}
                    onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                    className="w-full h-[42px] pl-10 pr-10 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                    placeholder="Re-type password"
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

            {/* Academic Information */}
            <div className="pt-3 border-t border-[#E7E5DF] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#243447]">
                  Academic Background
                </span>
                <span className="text-[11px] text-[#737B83]">Optional initially</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#737B83] mb-1">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full h-[42px] px-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F]"
                    placeholder="e.g. National Institute of Technology"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#737B83] mb-1">
                    Degree
                  </label>
                  <input
                    type="text"
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    className="w-full h-[42px] px-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F]"
                    placeholder="e.g. B.Tech / B.E."
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#737B83] mb-1">
                    Department / Major
                  </label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full h-[42px] px-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F]"
                    placeholder="e.g. Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#737B83] mb-1">
                    Graduation Year
                  </label>
                  <input
                    type="number"
                    value={formData.graduation_year}
                    onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                    className="w-full h-[42px] px-3 text-xs rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F]"
                    placeholder="e.g. 2026"
                  />
                </div>
              </div>
            </div>

            {/* Terms and consent */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#737B83]">
                <input
                  type="checkbox"
                  required
                  checked={formData.terms_consent}
                  onChange={(e) => setFormData({ ...formData, terms_consent: e.target.checked })}
                  className="rounded text-[#39796F] focus:ring-[#39796F] mt-0.5"
                />
                <span>
                  I agree to CareerOne's{' '}
                  <span className="text-[#39796F] font-semibold underline">Terms of Service</span>{' '}
                  and{' '}
                  <span className="text-[#39796F] font-semibold underline">Privacy Policy</span>.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[42px] px-6 rounded-[8px] font-semibold text-xs sm:text-sm text-white bg-[#243447] hover:bg-[#1D2A3A] transition shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Complete Registration</span>
              )}
            </button>
          </form>

          {/* Existing Account Footer Link */}
          <div className="mt-5 text-center text-xs text-[#737B83] space-y-2">
            <div>
              Already have a student account?{' '}
              <Link to="/student/login" className="font-semibold text-[#39796F] hover:underline">
                Sign in here
              </Link>
            </div>
            <div className="pt-2 border-t border-[#E7E5DF]">
              Are you an employer?{' '}
              <Link to="/recruiter/register" className="font-semibold text-[#39796F] hover:underline">
                Register as a Hiring Team
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Google Auth Modal */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        portalType="student"
        initialEmail={formData.email}
        initialName={formData.full_name}
        onSuccess={handleGoogleSuccess}
      />
    </div>
  );
};

export default StudentRegisterPage;
