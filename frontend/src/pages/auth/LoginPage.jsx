import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, Loader2, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        // Redirect to user's dashboard based on returned role
        const role = res.user?.role;
        const targetPath =
          role === 'student'
            ? '/dashboard/student'
            : role === 'recruiter'
            ? '/dashboard/recruiter'
            : '/dashboard/admin';

        navigate(targetPath, { replace: true });
      }
    } catch (err) {
      console.error('Login error:', err);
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

  // Demo auto-fill helpers for instant evaluator testing
  const autofillDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-brand-navy-950">
      <div className="max-w-md w-full space-y-6">
        {/* Card Container */}
        <div className="bg-white dark:bg-brand-navy-900 p-8 rounded-3xl border border-slate-200 dark:border-brand-navy-800 shadow-card-elevated">
          {/* Header */}
          <div className="text-center mb-6">
            <Logo size="md" showTagline={false} className="justify-center mb-4" />
            <h2 className="text-2xl font-extrabold text-brand-navy-900 dark:text-white tracking-tight">
              Sign in to your account
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Enter your credentials to access your CareerOne dashboard
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500 transition"
                  placeholder="name@college.edu or name@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500 transition"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-brand-electric-600 hover:bg-brand-electric-700 focus:outline-none focus:ring-2 focus:ring-brand-electric-500 shadow-md transition disabled:opacity-50 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In to Account</span>
              )}
            </button>
          </form>

          {/* Quick 1-Click Demo Fill for Evaluators */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-brand-navy-800">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 text-center mb-2.5">
              Instant 1-Click Demo Logins
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => autofillDemo('student.demo@careerone.com', 'Student@12345')}
                className="px-2 py-1.5 rounded-lg border border-brand-electric-200 dark:border-brand-electric-900/60 bg-brand-electric-50/60 dark:bg-brand-navy-950 text-[10px] font-bold text-brand-electric-700 dark:text-brand-cyan-400 hover:bg-brand-electric-100 transition"
              >
                Student Demo
              </button>
              <button
                type="button"
                onClick={() => autofillDemo('recruiter.demo@techcorp.com', 'Recruiter@12345')}
                className="px-2 py-1.5 rounded-lg border border-brand-violet-200 dark:border-brand-violet-900/60 bg-brand-violet-50/60 dark:bg-brand-navy-950 text-[10px] font-bold text-brand-violet-700 dark:text-brand-violet-400 hover:bg-brand-violet-100 transition"
              >
                Recruiter Demo
              </button>
              <button
                type="button"
                onClick={() => autofillDemo('admin@careerone.com', 'Admin@12345')}
                className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-brand-navy-700 bg-slate-100 dark:bg-brand-navy-950 text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
              >
                Admin Demo
              </button>
            </div>
          </div>

          {/* Footer Link */}
          <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-bold text-brand-electric-600 dark:text-brand-cyan-400 hover:underline">
              Create one now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
