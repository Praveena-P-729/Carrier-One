import React from 'react';
import { 
  Briefcase, 
  Layers, 
  FileText, 
  Clock, 
  ShieldCheck, 
  Award,
  ChevronRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const FeaturesPage = () => {
  const features = [
    {
      title: 'Unified Opportunity Aggregation',
      description: 'Discover software engineering jobs, research internships, high-impact conferences, and technical roles all within a single unified workspace.',
      icon: Layers,
      color: 'text-[#39796F]',
      bg: 'bg-[#39796F]/10',
      badge: 'Active Module',
    },
    {
      title: 'Instant Eligibility Intelligence',
      description: 'Never guess whether you meet the requirements. CareerOne calculates deterministic eligibility match scores against academic department, GPA, and graduation batch.',
      icon: Award,
      color: 'text-[#243447]',
      bg: 'bg-[#243447]/10',
      badge: 'Active Module',
    },
    {
      title: 'Student Profile & Skill Inventory',
      description: 'Store verified educational backgrounds, technical skill stacks, GitHub profiles, and resume links with instant live editing and database synchronization.',
      icon: FileText,
      color: 'text-[#D58B70]',
      bg: 'bg-[#D58B70]/15',
      badge: 'Active Module',
    },
    {
      title: 'Role-Based Authentication & Authorization',
      description: 'Separate, securely guarded portals for Students and Recruiters protected by Argon2id password hashing, Google OAuth 2.0 Identity Services, and HS256 JWT tokens.',
      icon: ShieldCheck,
      color: 'text-[#39796F]',
      bg: 'bg-[#39796F]/10',
      badge: 'Active Module',
    },
    {
      title: 'Real-Time Application Progress Tracker',
      description: 'Track the complete lifecycle of every application from Applied and Under Review to Interview Scheduled and Selected with status metrics.',
      icon: Clock,
      color: 'text-[#243447]',
      bg: 'bg-[#243447]/10',
      badge: 'Active Module',
    },
    {
      title: 'Recruiter Verified Pipelines',
      description: 'Company-backed recruiter profiles ensure direct communication with verified hiring teams without spam intermediaries or recruitment bots.',
      icon: Briefcase,
      color: 'text-[#D58B70]',
      bg: 'bg-[#D58B70]/15',
      badge: 'Active Module',
    },
  ];

  return (
    <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#39796F]">
          Platform Architecture
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#243447] tracking-tight mt-2">
          Engineered for Career Advancement
        </h1>
        <p className="mt-4 text-base text-[#737B83] leading-relaxed">
          Every tool inside CareerOne is built with purpose. Explore the core capabilities powering the platform for students and recruiters alike.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-[12px] bg-white border border-[#E7E5DF] shadow-[0_1px_3px_rgba(36,52,71,0.02)] hover:border-[#39796F]/40 transition duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-[8px] ${feat.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${feat.color}`} />
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2.5 py-1 rounded-[6px] bg-[#39796F]/10 text-[#39796F]">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#243447] mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-[#737B83] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Box */}
      <div className="rounded-[12px] bg-white border border-[#E7E5DF] p-6 sm:p-8 text-center shadow-[0_1px_3px_rgba(36,52,71,0.02)] max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-[#243447]">Ready to Explore Opportunities?</h2>
        <p className="text-sm text-[#737B83] max-w-xl mx-auto">
          Start discovering verified internships, calculate your eligibility instantly, and take the next step in your career.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
          <Link
            to="/explore"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-[42px] px-6 rounded-[8px] bg-[#243447] text-white text-xs font-semibold hover:bg-[#1D2A3A] transition shadow-sm"
          >
            <span>Explore Opportunities</span>
            <ChevronRight className="w-4 h-4 text-[#D58B70]" />
          </Link>
          <Link
            to="/student/register"
            className="w-full sm:w-auto inline-flex items-center justify-center h-[42px] px-6 rounded-[8px] bg-white border border-[#E7E5DF] text-[#243447] text-xs font-semibold hover:bg-[#F7F6F2] transition"
          >
            Create Student Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
