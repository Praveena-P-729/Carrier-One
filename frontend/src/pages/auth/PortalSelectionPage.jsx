import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Building2, ShieldCheck, ArrowLeft } from 'lucide-react';
import Logo from '../../components/common/Logo';

export const PortalSelectionPage = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F6F2] transition-colors duration-200">
      <div className="max-w-4xl mx-auto w-full">
        {/* Back navigation */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#737B83] hover:text-[#252B32] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to CareerOne Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Logo size="lg" showTagline={false} className="justify-center mb-4" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold mb-3">
            <span>Role-Based Opportunity Access</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#243447] tracking-tight">
            Welcome to CareerOne
          </h1>
          <p className="text-xs sm:text-sm text-[#737B83] mt-1.5 leading-relaxed">
            Your next opportunity starts here. Select your dedicated portal to continue.
          </p>
        </div>

        {/* Two Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* CARD 1: STUDENT / JOB SEEKER */}
          <div className="rounded-[12px] bg-white border border-[#E7E5DF] p-6 sm:p-7 shadow-[0_1px_3px_rgba(36,52,71,0.02)] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-semibold mb-3">
                <GraduationCap className="w-4 h-4" />
                <span>Job Seeker & Student Portal</span>
              </div>

              <h2 className="text-xl font-bold text-[#243447] mb-2">
                I'm a Student
              </h2>

              <p className="text-xs sm:text-sm text-[#737B83] leading-relaxed mb-6">
                Discover internships, entry-level jobs, and technical tracks. Check requirements before you apply and manage your application progress.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#E7E5DF]">
              <Link
                to="/student/login"
                className="w-full h-[42px] inline-flex items-center justify-center gap-2 px-6 rounded-[8px] font-semibold text-xs sm:text-sm text-white bg-[#243447] hover:bg-[#1D2A3A] transition shadow-sm"
              >
                <span>Continue as Student</span>
                <ArrowRight className="w-4 h-4 text-[#D58B70]" />
              </Link>

              <div className="text-center text-xs text-[#737B83]">
                New student?{' '}
                <Link to="/student/register" className="font-semibold text-[#39796F] hover:underline">
                  Create student profile
                </Link>
              </div>
            </div>
          </div>

          {/* CARD 2: HIRING TEAM */}
          <div className="rounded-[12px] bg-white border border-[#E7E5DF] p-6 sm:p-7 shadow-[0_1px_3px_rgba(36,52,71,0.02)] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#FAF3F0] border border-[#F5E5DF] text-[#D58B70] text-xs font-semibold mb-3">
                <Building2 className="w-4 h-4" />
                <span>Employers & Recruiter Portal</span>
              </div>

              <h2 className="text-xl font-bold text-[#243447] mb-2">
                I'm Hiring
              </h2>

              <p className="text-xs sm:text-sm text-[#737B83] leading-relaxed mb-6">
                Publish internships and job opportunities, review qualified applicants, and manage your campus recruitment pipeline.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#E7E5DF]">
              <Link
                to="/recruiter/login"
                className="w-full h-[42px] inline-flex items-center justify-center gap-2 px-6 rounded-[8px] font-semibold text-xs sm:text-sm text-white bg-[#39796F] hover:bg-[#2d6159] transition shadow-sm"
              >
                <span>Continue as Hiring Team</span>
                <ArrowRight className="w-4 h-4 text-[#D58B70]" />
              </Link>

              <div className="text-center text-xs text-[#737B83]">
                New company?{' '}
                <Link to="/recruiter/register" className="font-semibold text-[#39796F] hover:underline">
                  Register hiring team
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Security Assurance Badge */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-[#737B83]">
            <ShieldCheck className="w-4 h-4 text-[#39796F]" />
            <span>Protected by Argon2id Cryptographic Security & Strict Role-Based Separation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalSelectionPage;
