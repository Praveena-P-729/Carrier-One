import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  User, 
  LogOut, 
  Home, 
  Briefcase, 
  Award, 
  FileText, 
  Bell, 
  Compass, 
  ShieldCheck, 
  Building2, 
  Users, 
  Settings, 
  Moon, 
  Sun,
  Menu,
  X
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';

export const DashboardLayout = () => {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Role-specific nav links
  const studentNavItems = [
    { label: 'Overview', path: '/dashboard/student', icon: Home },
    { label: 'Explore Opportunities', path: '/explore', icon: Compass },
    { label: 'Application Tracker', path: '#applications', icon: Briefcase, badge: 'Phase 2' },
    { label: 'Resume & Documents', path: '#resumes', icon: FileText, badge: 'Phase 2' },
    { label: 'Skill Gap Analysis', path: '#skills', icon: Award, badge: 'Phase 2' },
  ];

  const recruiterNavItems = [
    { label: 'Organization Overview', path: '/dashboard/recruiter', icon: Building2 },
    { label: 'Post Opportunity', path: '#post-job', icon: Briefcase, badge: 'Phase 2' },
    { label: 'Applicant Pipeline', path: '#applicants', icon: Users, badge: 'Phase 2' },
    { label: 'Explore Platform', path: '/explore', icon: Compass },
  ];

  const adminNavItems = [
    { label: 'Platform Overview', path: '/dashboard/admin', icon: ShieldCheck },
    { label: 'User Directory', path: '#users', icon: Users, badge: 'Active' },
    { label: 'Organization Moderation', path: '#organizations', icon: Building2, badge: 'Phase 2' },
    { label: 'Opportunity Moderation', path: '#moderation', icon: Briefcase, badge: 'Phase 2' },
  ];

  const currentNavItems =
    role === 'student'
      ? studentNavItems
      : role === 'recruiter'
      ? recruiterNavItems
      : adminNavItems;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-navy-950 flex transition-colors duration-200">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-brand-navy-900 border-r border-slate-200 dark:border-brand-navy-800 flex flex-col justify-between transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo Header */}
          <div className="h-16 px-6 border-b border-slate-200 dark:border-brand-navy-800 flex items-center justify-between">
            <Link to="/" onClick={() => setSidebarOpen(false)}>
              <Logo size="sm" showTagline={false} />
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Profile Mini Card in Sidebar */}
          <div className="p-4 m-4 rounded-xl bg-slate-50 dark:bg-brand-navy-950/70 border border-slate-200/80 dark:border-brand-navy-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-electric-600 to-brand-violet-600 text-white flex items-center justify-center font-bold text-sm uppercase shadow-sm">
                {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {user?.full_name || 'My Profile'}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-electric-600 dark:text-brand-cyan-400">
                    {role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 space-y-1 mt-2">
            <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Workspace
            </p>
            {currentNavItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                    isActive
                      ? 'bg-brand-electric-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-navy-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-slate-100 dark:bg-brand-navy-800 text-slate-500 dark:text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Action */}
        <div className="p-4 border-t border-slate-200 dark:border-brand-navy-800 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-navy-800 rounded-lg transition"
          >
            <Compass className="w-4 h-4 text-brand-cyan-500" />
            <span>Public Home</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col lg:pl-64">
        {/* Top Header */}
        <header className="h-16 sticky top-0 z-30 bg-white/90 dark:bg-brand-navy-900/90 backdrop-blur-md border-b border-slate-200 dark:border-brand-navy-800 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-navy-800 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-electric-50 dark:bg-brand-navy-800 text-brand-electric-600 dark:text-brand-cyan-400 border border-brand-electric-100 dark:border-brand-navy-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Backend Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-brand-navy-800 transition"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-brand-navy-800">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-800 dark:text-white">{user?.full_name}</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-400 truncate max-w-[150px]">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Dynamic Route Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
