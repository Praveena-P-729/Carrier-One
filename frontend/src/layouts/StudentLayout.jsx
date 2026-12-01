import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  Home, 
  Briefcase, 
  GraduationCap, 
  Bookmark, 
  FileText, 
  Award, 
  Compass, 
  CheckCircle2, 
  Bell, 
  Settings, 
  LogOut, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  User, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';

export const StudentLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [notificationsOpen, setNotificationsOpen] = useState(false);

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
    navigate('/student/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/student/dashboard', icon: Home },
    { label: 'Explore Opportunities', path: '/explore', icon: Briefcase },
    { label: 'Saved Bookmarks', path: '/student/saved', icon: Bookmark },
    { label: 'My Applications', path: '/student/applications', icon: CheckCircle2 },
    { label: 'Skill Gap Analysis', path: '/student/skills', icon: Compass },
    { label: 'Profile & Resume', path: '/student/profile', icon: Award },
    { label: 'Account Settings', path: '/student/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F2] flex transition-colors duration-200 font-sans">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Student Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E7E5DF] flex flex-col justify-between transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Header */}
          <div className="h-16 px-6 border-b border-[#E7E5DF] flex items-center justify-between">
            <Link to="/" onClick={() => setSidebarOpen(false)}>
              <Logo size="sm" showTagline={false} />
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 text-[#737B83] hover:text-[#252B32]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Student Badge Card */}
          <div className="p-3.5 m-4 rounded-[12px] bg-[#F7F6F2] border border-[#E7E5DF]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[8px] bg-[#243447] text-white flex items-center justify-center font-bold text-xs shadow-sm">
                {user?.full_name?.charAt(0) || 'S'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#252B32] truncate">
                  {user?.full_name || 'Student Candidate'}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39796F]"></span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#39796F]">
                    Student Portal
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 space-y-1">
            <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#737B83]">
              Student Navigation
            </p>
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-[8px] text-xs transition ${
                    isActive
                      ? 'bg-[#243447] text-white shadow-sm font-semibold'
                      : 'text-[#737B83] hover:bg-[#F7F6F2] hover:text-[#252B32] font-medium'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#E7E5DF] space-y-1.5">
          <Link
            to="/explore"
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#737B83] hover:bg-[#F7F6F2] hover:text-[#252B32] rounded-[8px] transition"
          >
            <Compass className="w-4 h-4 text-[#39796F]" />
            <span>Explore All Tracks</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-[8px] transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col lg:pl-64">
        {/* Student Top Header */}
        <header className="h-16 sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E5DF] px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-[#737B83] hover:bg-[#F7F6F2] rounded-[8px]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-[6px] text-xs font-semibold bg-[#39796F]/10 text-[#39796F] border border-[#39796F]/20">
              <span className="w-2 h-2 rounded-full bg-[#39796F] animate-pulse"></span>
              Student Workspace Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell: Circular */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] border border-transparent hover:border-[#E7E5DF] transition relative"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D58B70]"></span>
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-[12px] bg-white border border-[#E7E5DF] shadow-lg p-4 z-50 text-xs">
                  <div className="font-semibold text-[#243447] pb-2 border-b border-[#E7E5DF]">
                    Student Notifications
                  </div>
                  <div className="py-3 text-[#737B83] space-y-2">
                    <p className="p-2.5 rounded-[8px] bg-[#F7F6F2] text-xs">
                      Welcome to CareerOne! Complete your profile to match with top recruiter listings.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Student User Pill */}
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-[#E7E5DF]">
              <div className="text-right">
                <p className="text-xs font-semibold text-[#243447] truncate max-w-[140px]">
                  {user?.full_name}
                </p>
                <p className="text-[10px] text-[#737B83] truncate max-w-[140px]">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
