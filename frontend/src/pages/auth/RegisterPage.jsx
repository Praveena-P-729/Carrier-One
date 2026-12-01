import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Lock, 
  Mail, 
  User, 
  Building2, 
  GraduationCap, 
  Briefcase, 
  Globe, 
  AlertCircle, 
  Loader2, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';

export const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'recruiter' ? 'recruiter' : 'student';

  const [role, setRole] = useState(initialRole);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Recruiter-specific fields
  const [organizationName, setOrganizationName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [organizationWebsite, setOrganizationWebsite] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        email: email.trim(),
        password,
        role,
        full_name: fullName.trim(),
        ...(role === 'recruiter' && {
          organization_name: organizationName.trim(),
          job_title: jobTitle.trim(),
          organization_website: organizationWebsite.trim() || undefined,
        }),
      };

      const res = await register(payload);
      if (res.success) {
        const targetPath = role === 'student' ? '/dashboard/student' : '/dashboard/recruiter';
        navigate(targetPath, { replace: true });
      }
    } catch (err) {
      console.error('Registration error:', err);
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

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-brand-navy-950">
      <div className="max-w-lg w-full space-y-6">
        <div className="bg-white dark:bg-brand-navy-900 p-8 rounded-3xl border border-slate-200 dark:border-brand-navy-800 shadow-card-elevated">
          {/* Header */}
          <div className="text-center mb-6">
            <Logo size="md" showTagline={false} className="justify-center mb-3" />
            <h2 className="text-2xl font-extrabold text-brand-navy-900 dark:text-white tracking-tight">
              Create your CareerOne account
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Select your role and begin managing your career opportunities
            </p>
          </div>

          {/* Role Selector Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 dark:bg-brand-navy-950 border border-slate-200 dark:border-brand-navy-800 mb-6">
            <button
              type="button"
              onClick={() => { setRole('student'); setError(null); }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition ${
                role === 'student'
                  ? 'bg-white dark:bg-brand-navy-800 text-brand-electric-600 dark:text-brand-cyan-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>I am a Student</span>
            </button>

            <button
              type="button"
              onClick={() => { setRole('recruiter'); setError(null); }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition ${
                role === 'recruiter'
                  ? 'bg-white dark:bg-brand-navy-800 text-brand-violet-600 dark:text-brand-violet-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>I am a Recruiter</span>
            </button>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Legal Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500"
                  placeholder="e.g. Aarav Sharma"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {role === 'recruiter' ? 'Work Email Address *' : 'College or Personal Email *'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500"
                  placeholder={role === 'recruiter' ? 'name@techcorp.com' : 'aarav@college.edu'}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Create Password (min 8 characters) *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500"
                  placeholder="At least 8 characters"
                />
              </div>
            </div>

            {/* Recruiter-Specific Fields */}
            {role === 'recruiter' && (
              <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-brand-navy-800">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Organization / Company Name *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500"
                      placeholder="e.g. TechCorp Innovations"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Job Title *
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500"
                        placeholder="e.g. Lead Talent Scout"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Company Website
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="url"
                        value={organizationWebsite}
                        onChange={(e) => setOrganizationWebsite(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-brand-navy-700 bg-slate-50 dark:bg-brand-navy-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-electric-500"
                        placeholder="https://company.com"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs text-white focus:outline-none focus:ring-2 shadow-md transition disabled:opacity-50 active:scale-[0.98] flex items-center justify-center gap-2 ${
                role === 'student'
                  ? 'bg-brand-electric-600 hover:bg-brand-electric-700 focus:ring-brand-electric-500'
                  : 'bg-brand-violet-600 hover:bg-brand-violet-700 focus:ring-brand-violet-500'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Register as {role === 'student' ? 'Student' : 'Recruiter'}</span>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-brand-electric-600 dark:text-brand-cyan-400 hover:underline">
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
