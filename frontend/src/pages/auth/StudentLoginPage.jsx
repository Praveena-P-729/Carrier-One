import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  Loader2, 
  AlertCircle, 
  GraduationCap, 
  ArrowRight,
  ShieldCheck,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';
import GoogleAuthModal from '../../components/auth/GoogleAuthModal';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';
import RoleSelectionModal from '../../components/auth/RoleSelectionModal';

export const StudentLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [onboardingData, setOnboardingData] = useState(null);
  const [error, setError] = useState(null);
  const [forgotModal, setForgotModal] = useState(false);

  const { studentLogin, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await studentLogin({
        email: email.trim(),
        password,
        remember_me: rememberMe,
      });
      if (res.success) {
        navigate('/student/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Student login error:', err);
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Authentication failed. Please verify your credentials.';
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
        intended_portal: 'student',
      });
      if (res.needs_onboarding) {
        setOnboardingData(res);
      } else if (res.success || res.access_token) {
        navigate('/student/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Google sign-in error:', err);
      setError(err.response?.data?.detail || err.message || 'Google sign-in failed');
    }
  };

  const autofillStudentDemo = () => {
    setEmail('student.demo@careerone.com');
    setPassword('Student@12345');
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
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Portal</span>
            </div>
            <h1 className="text-2xl font-bold text-[#243447] tracking-tight">
              Welcome back!
            </h1>
            <p className="text-xs text-[#737B83] mt-1.5 max-w-xs mx-auto leading-relaxed">
              Your next opportunity is just a few steps away. Sign in to continue your journey.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3.5 rounded-[8px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#C27357] text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D58B70]" />
              <div>
                <span>{error}</span>
                {error.includes('/recruiter/login') && (
                  <div className="mt-1.5">
                    <Link
                      to="/recruiter/login"
                      className="inline-flex items-center gap-1 font-semibold text-[#39796F] underline"
                    >
                      <span>Switch to Hiring Team Portal</span>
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
              portalType="student"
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
            <span className="bg-white px-3 text-[11px] uppercase tracking-wider text-[#737B83] font-semibold absolute">
              or sign in with email
            </span>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#252B32] mb-1.5">
                Student Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-[42px] pl-10 pr-3.5 text-xs sm:text-sm rounded-[8px] border border-[#E7E5DF] bg-white text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#39796F] focus:ring-1 focus:ring-[#39796F] transition"
                  placeholder="name@college.edu or email@example.com"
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
                  placeholder="Enter your password"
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
                <span>Sign In as Student</span>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill */}
          <div className="mt-4 pt-4 border-t border-[#E7E5DF]">
            <button
              type="button"
              onClick={autofillStudentDemo}
              className="w-full h-[38px] px-3 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] hover:bg-[#E7E5DF] text-xs font-semibold text-[#252B32] transition flex items-center justify-center gap-1.5"
            >
              <span>Autofill Student Demo (student.demo@careerone.com)</span>
            </button>
          </div>

          {/* Footer Navigation Links */}
          <div className="mt-5 space-y-2 text-center text-xs text-[#737B83]">
            <div>
              Don't have an account?{' '}
              <Link to="/student/register" className="font-semibold text-[#39796F] hover:underline">
                Create an account
              </Link>
            </div>
            <div className="pt-2 border-t border-[#E7E5DF]">
              Are you an employer?{' '}
              <Link to="/recruiter/login" className="font-semibold text-[#39796F] hover:underline inline-flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Go to Hiring Team Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal Helper */}
      {forgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-lg max-w-sm w-full p-6 text-center">
            <div className="w-10 h-10 rounded-[8px] bg-[#F0F7F6] text-[#39796F] flex items-center justify-center mx-auto mb-3">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#243447]">Password Recovery</h3>
            <p className="text-xs text-[#737B83] mt-2 leading-relaxed">
              Password reset links are dispatched to institutional emails. You can also sign in instantly using the demo credentials or Google authentication.
            </p>
            <button
              onClick={() => setForgotModal(false)}
              className="mt-5 w-full h-[42px] px-5 rounded-[8px] bg-[#243447] text-white text-xs font-semibold hover:bg-[#1D2A3A] transition"
            >
              Back to Login
            </button>
          </div>
        </div>
      )}

      {/* Google Authentication & 2-Step Verification Modal */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        portalType="student"
        initialEmail={email}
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

export default StudentLoginPage;
