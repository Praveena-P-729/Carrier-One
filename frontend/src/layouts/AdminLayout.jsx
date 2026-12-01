import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  ShieldCheck, 
  Users, 
  Building2, 
  Briefcase, 
  Activity, 
  LogOut, 
  Menu, 
  X, 
  ExternalLink,
  ChevronRight,
  Database,
  Compass
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Platform Command Center', path: '/dashboard/admin', icon: ShieldCheck },
    { label: 'User Management', path: '/dashboard/admin#users', icon: Users },
    { label: 'Company Verification', path: '/dashboard/admin#companies', icon: Building2 },
    { label: 'Opportunity Moderation', path: '/dashboard/admin#opportunities', icon: Briefcase },
    { label: 'Security & Audit Logs', path: '/dashboard/admin#audit', icon: Database },
    { label: 'Explore Opportunities', path: '/explore', icon: Compass },
    { label: 'Public Showcase', path: '/', icon: ExternalLink },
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

      {/* Admin Sidebar */}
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

          {/* Admin Identity Card */}
          <div className="p-3.5 m-4 rounded-[12px] bg-[#F7F6F2] border border-[#E7E5DF]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[8px] bg-[#243447] text-white flex items-center justify-center font-bold text-xs shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#D58B70]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#252B32] truncate">
                  {user?.full_name || 'Root Administrator'}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39796F]"></span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#39796F]">
                    System Superuser
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 space-y-1">
            <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#737B83]">
              Governance Console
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
          <div className="px-3 py-2 text-[11px] text-[#737B83] flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-[#39796F]" />
            <span>PostgreSQL Online</span>
          </div>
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
        {/* Admin Top Header */}
        <header className="h-16 sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7E5DF] px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-[#737B83] hover:bg-[#F7F6F2] rounded-[8px]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-[6px] text-xs font-semibold bg-[#243447]/10 text-[#243447] border border-[#243447]/20">
              <span className="w-2 h-2 rounded-full bg-[#39796F]"></span>
              Root Enterprise Console Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-semibold text-[#243447]">
                {user?.full_name || 'Root Administrator'}
              </p>
              <p className="text-[10px] text-[#737B83]">{user?.email}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#243447] text-white flex items-center justify-center text-xs font-bold">
              A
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

export default AdminLayout;
