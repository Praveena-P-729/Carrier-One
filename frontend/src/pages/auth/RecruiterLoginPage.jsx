import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  Loader2, 
  AlertCircle, 
  Building2, 
  ArrowRight,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';
import GoogleAuthModal from '../../components/auth/GoogleAuthModal';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';
import RoleSelectionModal from '../../components/auth/RoleSelectionModal';

export const RecruiterLoginPage = () => {
  const [workEmail, setWorkEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [onboardingData, setOnboardingData] = useState(null);
  const [error, setError] = useState(null);
  const [forgotModal, setForgotModal] = useState(false);

  const { recruiterLogin, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await recruiterLogin({
        work_email: workEmail.trim(),
        password,
        remember_me: rememberMe,
      });
      if (res.success) {
        navigate('/recruiter/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Recruiter login error:', err);
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Authentication failed. Please verify your work credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    setError(null);
    setShowGoogleModal(true);
  };

  const handleGoogleSuccess = async (googleAuthData) => {
    setError(null);
    try {
      const res = await googleLogin({
        ...googleAuthData,
        intended_portal: 'recruiter',
      });
      if (res.needs_onboarding) {
        setOnboardingData(res);
      } else if (res.success || res.access_token) {
        navigate('/recruiter/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Google sign-in error:', err);
      setError(err.response?.data?.detail || err.message || 'Google sign-in failed');
    }
  };

  const autofillRecruiterDemo = () => {
    setWorkEmail('recruiter.demo@techcorp.com');
    setPassword('Recruiter@12345');
    setError(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2]">
      <div className="max-w-md w-full">
        {/* Handcrafted Clean White Card */}
        <div className="bg-white p-6 sm:p-8 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
          {/* Header */}
          <div className="text-center mb-6">
            <Logo size="md" showTagline={false} className="justify-center mb-4" />
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#D58B70] text-xs font-medium mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>Hiring Team Portal</span>
            </div>
            <h1 className="text-2xl font-semibold text-[#243447] tracking-tight">
              Welcome back!
            </h1>
            <p className="text-xs text-[#737B83] mt-1.5 max-w-xs mx-auto leading-relaxed">
              Sign in to manage your postings, review applicants, and track candidate interviews.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3 rounded-[10px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#C27357] text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D58B70]" />
              <div>
                <span>{error}</span>
                {error.includes('/student/login') && (
                  <div className="mt-1.5">
                    <Link
                      to="/student/login"
                      className="inline-flex items-center gap-1 font-medium text-[#39796F] underline"
                    >
                      <span>Switch to Student Portal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Official Google Sign In Button */}
          <div className="mb-5">
            <GoogleSignInButton
              portalType="recruiter"
              text="continue_with"
              shape="rectangular"
              width={380}
              onSuccess={handleGoogleSuccess}
              onError={(msg) => setError(msg)}
              onFallbackClick={handleGoogleSignIn}
              disabled={loading}
            />
          </div>

          {/* OR Separator */}
          <div className="relative flex items-center justify-center mb-5">
            <div className="border-t border-[#E7E5DF] w-full" />
            <span className="bg-white px-3 text-[11px] uppercase tracking-wider text-[#737B83] font-medium absolute">
              or use work email
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                Official Work Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  className="w-full h-[42px] pl-10 pr-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-[42px] pl-10 pr-10 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                  placeholder="Enter your employer password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B83] hover:text-[#252B32]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none text-[#737B83]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-[#39796F] focus:ring-[#39796F]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setForgotModal(true)}
                className="font-semibold text-[#39796F] hover:text-[#2d6159] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Primary Sign In Button: Deep Navy */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[42px] px-6 rounded-[8px] font-semibold text-xs sm:text-sm text-white bg-[#243447] hover:bg-[#1D2A3A] transition shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Hiring Workspace</span>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill */}
          <div className="mt-4 pt-4 border-t border-[#E7E5DF]">
            <button
              type="button"
              onClick={autofillRecruiterDemo}
              className="w-full h-[38px] px-3 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] hover:bg-[#E7E5DF] text-xs font-semibold text-[#252B32] transition flex items-center justify-center gap-1.5"
            >
              <span>Autofill Recruiter Demo (recruiter.demo@techcorp.com)</span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="mt-5 space-y-2 text-center text-xs text-[#737B83]">
            <div>
              New hiring organization?{' '}
              <Link to="/recruiter/register" className="font-semibold text-[#39796F] hover:underline">
                Register as a Hiring Team
              </Link>
            </div>
            <div className="pt-2 border-t border-[#E7E5DF]">
              Are you a student or job seeker?{' '}
              <Link to="/student/login" className="font-semibold text-[#39796F] hover:underline inline-flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Go to Student Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal Helper */}
      {forgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-lg max-w-sm w-full p-6 text-center">
            <div className="w-10 h-10 rounded-[8px] bg-[#FAF3F0] text-[#D58B70] flex items-center justify-center mx-auto mb-3">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#243447]">Corporate Access Recovery</h3>
            <p className="text-xs text-[#737B83] mt-2 leading-relaxed">
              Please contact your organization administrator or platform security desk at <span className="font-mono text-[#243447]">security@careerone.com</span> to re-issue corporate credentials.
            </p>
            <button
              onClick={() => setForgotModal(false)}
              className="mt-5 w-full h-[42px] px-5 rounded-[8px] bg-[#243447] text-white text-xs font-semibold hover:bg-[#1D2A3A] transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Google Authentication Modal */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        portalType="recruiter"
        initialEmail={workEmail}
        onSuccess={handleGoogleSuccess}
      />

      {/* Role Selection & Onboarding Modal for First-time Google Accounts */}
      {onboardingData && (
        <RoleSelectionModal
          isOpen={!!onboardingData}
          onClose={() => setOnboardingData(null)}
          onboardingToken={onboardingData.onboarding_token}
          userData={onboardingData}
        />
      )}
    </div>
  );
};

export default RecruiterLoginPage;
