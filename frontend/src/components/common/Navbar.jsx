import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  LayoutDashboard, 
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../../context/AuthContext';

export const Navbar = () => {
  const { isAuthenticated, user, role, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore Opportunities', path: '/explore' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Contact', path: '/contact' },
  ];

  const getDashboardPath = () => {
    if (role === 'student') return '/student/dashboard';
    if (role === 'recruiter') return '/recruiter/dashboard';
    if (role === 'admin') return '/dashboard/admin';
    return '/';
  };

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E7E5DF] bg-[#FFFFFF]/95 backdrop-blur-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center">
          <Logo size="md" showTagline={false} />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-[8px] text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#39796F] bg-[#F0F7F6] font-semibold'
                    : 'text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Auth State */}
        <div className="hidden lg:flex items-center gap-3 shrink-0 whitespace-nowrap">
          {isAuthenticated ? (
            /* User Dropdown */
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 px-3 h-[40px] rounded-[8px] border border-[#E7E5DF] bg-white hover:bg-[#F7F6F2] transition focus:outline-none focus:ring-2 focus:ring-[#39796F]/30"
              >
                <div className="w-6 h-6 rounded-[6px] bg-[#243447] text-white flex items-center justify-center font-semibold text-[11px] uppercase">
                  {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-[#252B32] max-w-[120px] truncate">
                    {user?.full_name || 'My Account'}
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-[#39796F]">
                    {role}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#737B83]" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-[12px] bg-white border border-[#E7E5DF] shadow-md py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-[#E7E5DF]">
                    <p className="text-[11px] text-[#737B83]">Signed in as</p>
                    <p className="text-xs font-semibold text-[#252B32] truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>

                  <Link
                    to={getDashboardPath()}
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#252B32] hover:bg-[#F7F6F2] transition"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5 text-[#39796F]" />
                    <span>Go to Dashboard</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#DC2626] hover:bg-[#FAF3F0] transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Auth Buttons: Standardized to exact 42px height, 8px radius, font-semibold */
            <div className="flex items-center gap-2.5">
              <Link
                to="/login"
                className="h-[42px] min-h-[42px] px-5 rounded-[8px] inline-flex items-center justify-center text-sm font-semibold text-[#252B32] bg-white hover:bg-[#F7F6F2] border border-[#E7E5DF] hover:border-[#D0CFC9] transition shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="h-[42px] min-h-[42px] px-5 rounded-[8px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#243447] hover:bg-[#1D2A3A] transition shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D58B70]" />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-[8px] text-[#252B32] hover:bg-[#F7F6F2]"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E7E5DF] bg-white px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-[8px] text-sm font-medium text-[#252B32] hover:bg-[#F7F6F2]"
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-4 border-t border-[#E7E5DF] space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-[42px] flex items-center gap-2 px-3 rounded-[8px] text-sm font-semibold text-white bg-[#243447] justify-center"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#39796F]" />
                  <span>Dashboard ({role})</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="h-[42px] w-full flex items-center gap-2 px-3 rounded-[8px] text-sm font-semibold text-[#DC2626] hover:bg-[#FAF3F0] justify-center"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-[42px] min-h-[42px] px-4 inline-flex items-center justify-center text-sm font-semibold rounded-[8px] text-[#252B32] bg-white border border-[#E7E5DF] hover:bg-[#F7F6F2] transition text-center"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-[42px] min-h-[42px] px-4 inline-flex items-center justify-center text-sm font-semibold rounded-[8px] text-white bg-[#243447] hover:bg-[#1D2A3A] transition text-center"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
