import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Building2, 
  FileText,
  SlidersHorizontal,
  Compass,
  Check
} from 'lucide-react';

export const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.append('q', searchTerm.trim());
    if (locationTerm.trim()) params.append('location', locationTerm.trim());
    navigate(`/explore?${params.toString()}`);
  };

  const popularSearches = [
    { label: 'Software Engineer', query: 'Software' },
    { label: 'Frontend Developer', query: 'Frontend' },
    { label: 'Data Analyst', query: 'Data' },
    { label: 'Summer Internships', query: 'Internship' },
    { label: 'Remote Roles', query: 'Remote' },
  ];

  return (
    <div className="flex flex-col bg-[#F7F6F2]">
      {/* ── 1. Clean, Intentional Page Introduction (NO oversized gradient banner) ── */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E7E5DF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Subtle Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[8px] bg-[#F0F7F6] border border-[#DCEEED] text-[#39796F] text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#39796F]" />
            <span>Curated Career Opportunities • Verified Eligibility</span>
          </div>

          {/* Simple, Authoritative Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#243447] tracking-tight leading-tight max-w-3xl mx-auto">
            Discover student internships and graduate roles with real eligibility.
          </h1>

          {/* Short, Friendly Description */}
          <p className="mt-4 text-sm sm:text-base text-[#737B83] max-w-2xl mx-auto leading-relaxed">
            CareerOne connects college students and fresh graduates directly with verified companies. Check requirements before you apply and manage your application funnel.
          </p>

          {/* ── Accessible, Functional Opportunity Search Bar ── */}
          <div className="mt-8 max-w-3xl mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="bg-white p-2 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col md:flex-row items-center gap-2"
            >
              <div className="relative flex-1 w-full flex items-center pl-3">
                <Search className="w-4 h-4 text-[#737B83] shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Job title, technical skill, or keyword..."
                  className="w-full h-[42px] px-3 text-sm text-[#252B32] placeholder-[#737B83] bg-transparent focus:outline-none"
                />
              </div>

              <div className="hidden md:block w-px h-7 bg-[#E7E5DF]" />

              <div className="relative flex-1 w-full flex items-center pl-3">
                <MapPin className="w-4 h-4 text-[#737B83] shrink-0" />
                <input
                  type="text"
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                  placeholder="City, state, or 'Remote'..."
                  className="w-full h-[42px] px-3 text-sm text-[#252B32] placeholder-[#737B83] bg-transparent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto h-[42px] px-6 bg-[#243447] hover:bg-[#1D2A3A] text-white text-sm font-semibold rounded-[8px] transition-colors shrink-0 flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4 text-[#D58B70]" />
              </button>
            </form>

            {/* Popular Search Tags */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#737B83]">
              <span className="font-medium text-[#252B32]">Popular:</span>
              {popularSearches.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => navigate(`/explore?q=${encodeURIComponent(tag.query)}`)}
                  className="px-2.5 py-1 rounded-[6px] bg-white border border-[#E7E5DF] text-[#737B83] hover:text-[#243447] hover:border-[#C3CFDD] transition-colors"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The 4 Product Foundations (Handcrafted Cards) ── */}
      <section className="py-16 bg-[#FFFFFF] border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#39796F] mb-1.5">
              The CareerOne Way
            </h2>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#243447]">
              Designed to simplify the entire student career journey.
            </h3>
            <p className="text-xs sm:text-sm text-[#737B83] mt-2">
              Combining the discovery power of leading job boards with transparent criteria evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Opportunity Discovery',
                desc: 'Browse verified full-time positions and summer internships from active engineering and product teams.',
                icon: Briefcase,
                tag: 'Discovery',
              },
              {
                title: 'Eligibility Evaluation',
                desc: 'Know where you stand. Our deterministic engine evaluates your degree, department, batch, and skills.',
                icon: CheckCircle2,
                tag: 'Clarity',
              },
              {
                title: '1-Click Application',
                desc: 'Apply directly using your verified profile and resume, or record external portal submissions cleanly.',
                icon: FileText,
                tag: 'Simplicity',
              },
              {
                title: 'Pipeline Tracker',
                desc: 'Track every application through applied, under review, interview, and offer stages without guesswork.',
                icon: Compass,
                tag: 'Tracking',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-[12px] border border-[#E7E5DF] hover:border-[#39796F]/40 shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] flex items-center justify-center text-[#243447] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#39796F] uppercase tracking-wide">
                      {feature.tag}
                    </span>
                    <h4 className="text-base font-semibold text-[#243447] mt-1 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-[#737B83] leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E7E5DF]">
                    <Link
                      to="/explore"
                      className="text-xs font-semibold text-[#39796F] hover:text-[#254E48] inline-flex items-center gap-1"
                    >
                      <span>Explore opportunities</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. Dual Value Section: Students & Hiring Teams ── */}
      <section className="py-16 bg-[#F7F6F2] border-b border-[#E7E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* For Students */}
            <div className="bg-white p-6 sm:p-7 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-4">
                  <GraduationCap className="w-4 h-4" />
                  <span>For Students & Graduates</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#243447] mb-3">
                  Understand your fit, then apply with confidence.
                </h3>
                <p className="text-xs sm:text-sm text-[#737B83] mb-6 leading-relaxed">
                  No more applying blindly to jobs with hidden prerequisites. Check skill match percentages, identify skill gaps, and build a verified profile.
                </p>

                <ul className="space-y-3 text-xs text-[#252B32]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#F0F7F6] text-[#39796F] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-2.5 h-2.5" /></span>
                    <span><strong>Transparent Eligibility:</strong> Degree, department, batch, and skill match breakdown.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#F0F7F6] text-[#39796F] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-2.5 h-2.5" /></span>
                    <span><strong>Unified Application Tracker:</strong> Real-time progress updates for internal & external applications.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#F0F7F6] text-[#39796F] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-2.5 h-2.5" /></span>
                    <span><strong>Skills & Readiness Score:</strong> Interactive skill tags and profile completeness meter.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E7E5DF] flex items-center justify-between">
                <Link
                  to="/student/register"
                  className="h-[42px] px-5 bg-[#243447] hover:bg-[#1D2A3A] text-white text-sm font-semibold rounded-[8px] transition inline-flex items-center justify-center shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
                >
                  Create Student Account
                </Link>
                <Link
                  to="/student/login"
                  className="text-xs font-semibold text-[#39796F] hover:text-[#254E48] inline-flex items-center gap-1"
                >
                  <span>Sign in</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D58B70]" />
                </Link>
              </div>
            </div>

            {/* For Recruiters */}
            <div className="bg-white p-6 sm:p-7 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#FAF3F0] text-[#D58B70] text-xs font-semibold mb-4">
                  <Building2 className="w-4 h-4" />
                  <span>For Hiring Teams & Startups</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#243447] mb-3">
                  Receive pre-qualified candidate applications.
                </h3>
                <p className="text-xs sm:text-sm text-[#737B83] mb-6 leading-relaxed">
                  Define your exact department, batch, and technical requirements. Get candidate applications accompanied by eligibility scores to eliminate manual screening.
                </p>

                <ul className="space-y-3 text-xs text-[#252B32]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#FAF3F0] text-[#D58B70] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-2.5 h-2.5" /></span>
                    <span><strong>Opportunity Studio:</strong> Post full-time positions and internships with specific criteria.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#FAF3F0] text-[#D58B70] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-2.5 h-2.5" /></span>
                    <span><strong>Candidate Pipeline:</strong> Advance applicants through review, shortlist, interview, and offer.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#FAF3F0] text-[#D58B70] flex items-center justify-center shrink-0 mt-0.5"><Check className="w-2.5 h-2.5" /></span>
                    <span><strong>Verified Organization Profile:</strong> Build brand credibility with campus talent.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E7E5DF] flex items-center justify-between">
                <Link
                  to="/recruiter/register"
                  className="h-[42px] px-5 bg-[#39796F] hover:bg-[#2F645C] text-white text-sm font-semibold rounded-[8px] transition inline-flex items-center justify-center shadow-[0_1px_2px_rgba(57,121,111,0.02)]"
                >
                  Create Recruiter Account
                </Link>
                <Link
                  to="/recruiter/login"
                  className="text-xs font-semibold text-[#39796F] hover:text-[#254E48] inline-flex items-center gap-1"
                >
                  <span>Recruiter Sign in</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D58B70]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Clean, Purposeful Call to Action ── */}
      <section className="py-14 bg-white border-b border-[#E7E5DF]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#243447]">
            Start exploring opportunities today.
          </h3>
          <p className="text-xs sm:text-sm text-[#737B83] mt-2 mb-6">
            Join thousands of students and hiring teams already using CareerOne.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/explore"
              className="h-[42px] px-6 bg-[#243447] hover:bg-[#1D2A3A] text-white text-sm font-semibold rounded-[8px] transition inline-flex items-center justify-center shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
            >
              Explore Opportunities
            </Link>
            <Link
              to="/student/register"
              className="h-[42px] px-6 bg-white hover:bg-[#F7F6F2] text-[#252B32] border border-[#E7E5DF] text-sm font-semibold rounded-[8px] transition inline-flex items-center justify-center shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
            >
              Sign Up as Student
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
