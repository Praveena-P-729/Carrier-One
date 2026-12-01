import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { ShieldCheck } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-[#E7E5DF] bg-[#FFFFFF] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <Logo size="md" showTagline={true} />
            <p className="text-xs sm:text-sm text-[#737B83] max-w-sm leading-relaxed mt-2">
              CareerOne is a student-focused career and opportunity discovery platform that combines the clarity of modern recruitment with verified eligibility evaluation.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#39796F] font-medium pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Eligibility • Production Authentication Security</span>
            </div>
          </div>

          {/* Platform Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#243447] mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-[#737B83] font-medium">
              <li><Link to="/" className="hover:text-[#39796F] transition">Home</Link></li>
              <li><Link to="/explore" className="hover:text-[#39796F] transition">Explore Opportunities</Link></li>
              <li><Link to="/about" className="hover:text-[#39796F] transition">About CareerOne</Link></li>
              <li><Link to="/features" className="hover:text-[#39796F] transition">Features & Ecosystem</Link></li>
              <li><Link to="/contact" className="hover:text-[#39796F] transition">Support & Contact</Link></li>
            </ul>
          </div>

          {/* Access Portals */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#243447] mb-3">
              Portals
            </h4>
            <ul className="space-y-2 text-xs text-[#737B83] font-medium">
              <li><Link to="/student/login" className="hover:text-[#39796F] transition">Student Sign In</Link></li>
              <li><Link to="/recruiter/login" className="hover:text-[#39796F] transition">Hiring Team Portal</Link></li>
              <li><Link to="/student/register" className="hover:text-[#39796F] transition">Student Registration</Link></li>
              <li><Link to="/recruiter/register" className="hover:text-[#39796F] transition">Recruiter Registration</Link></li>
              <li><a href="http://127.0.0.1:8000/docs" target="_blank" rel="noreferrer" className="hover:text-[#39796F] transition">API Documentation</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#E7E5DF] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737B83]">
          <p>© {new Date().getFullYear()} CareerOne. Designed for students and hiring teams.</p>
          <p className="flex items-center gap-1.5 text-xs text-[#737B83]">
            <span>Clean • Deterministic • Purpose-built</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
