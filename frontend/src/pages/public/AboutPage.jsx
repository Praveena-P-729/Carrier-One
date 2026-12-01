import React from 'react';
import { Target, Compass, Users, Shield, Cpu, Award } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#39796F]">
          About CareerOne
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#243447] tracking-tight mt-2">
          Bridging the Gap Between Education and Opportunity
        </h1>
        <p className="mt-4 text-base text-[#737B83] leading-relaxed">
          CareerOne was founded with a single mission: empower college students and fresh graduates with a transparent, structured, and deterministic career opportunity platform.
        </p>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
        <div className="p-5 sm:p-7 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
          <div className="w-11 h-11 rounded-[8px] bg-[#39796F]/10 text-[#39796F] flex items-center justify-center mb-5">
            <Target className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-[#243447] mb-2.5">Our Mission</h2>
          <p className="text-sm text-[#737B83] leading-relaxed">
            To eliminate the friction and fragmentation of the modern job search for early-career individuals. By unifying industry jobs, internships, eligibility evaluation, and application tracking into one verified portal, we enable every graduate to find and qualify for the exact opportunity suited to their strengths.
          </p>
        </div>

        <div className="p-5 sm:p-7 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
          <div className="w-11 h-11 rounded-[8px] bg-[#243447]/10 text-[#243447] flex items-center justify-center mb-5">
            <Compass className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-[#243447] mb-2.5">Our Vision</h2>
          <p className="text-sm text-[#737B83] leading-relaxed">
            A future where no student misses a career-defining internship or job deadline due to scattered university noticeboards or disreputable third-party job aggregators. CareerOne sets the standard for verified credentials and transparent recruitment.
          </p>
        </div>
      </div>

      {/* Core Architectural Values */}
      <div className="mb-20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-bold text-[#243447]">
            Core Principles Behind CareerOne
          </h2>
          <p className="text-sm text-[#737B83] mt-2">
            Engineered with architectural rigor, data integrity, and strict access control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
            <div className="w-10 h-10 rounded-[8px] bg-[#39796F]/10 text-[#39796F] flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#243447] mb-2">Zero Fake Listings</h3>
            <p className="text-xs text-[#737B83] leading-relaxed">
              Recruiter accounts must be validated and tied to authentic corporate email domains. Public users cannot self-assign privileged status.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
            <div className="w-10 h-10 rounded-[8px] bg-[#243447]/10 text-[#243447] flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#243447] mb-2">High-Performance Foundation</h3>
            <p className="text-xs text-[#737B83] leading-relaxed">
              Powered by Python 3.11, FastAPI, PostgreSQL, and React Vite for sub-millisecond response times and airtight Argon2 cryptographic security.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)]">
            <div className="w-10 h-10 rounded-[8px] bg-[#D58B70]/15 text-[#D58B70] flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#243447] mb-2">Skill-First Progression</h3>
            <p className="text-xs text-[#737B83] leading-relaxed">
              Empowering students to identify curriculum skill gaps before graduation and bridge them with real-world project portfolios and verified credentials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
