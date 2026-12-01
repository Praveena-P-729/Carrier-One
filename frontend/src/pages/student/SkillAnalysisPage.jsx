import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  TrendingUp, 
  Layers, 
  Briefcase, 
  ArrowRight,
  RefreshCw,
  Search
} from 'lucide-react';
import { Link } from 'react-router-dom';
import studentService from '../../services/studentService';
import opportunityService from '../../services/opportunityService';
import SkillTag from '../../components/common/SkillTag';
import LoadingState from '../../components/common/LoadingState';

export const SkillAnalysisPage = () => {
  const [profile, setProfile] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [savingSkill, setSavingSkill] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [profRes, oppsRes] = await Promise.allSettled([
        studentService.getProfile(),
        opportunityService.getOpportunities({ limit: 50 })
      ]);

      if (profRes.status === 'fulfilled' && profRes.value) {
        setProfile(profRes.value.profile || profRes.value);
      }
      if (oppsRes.status === 'fulfilled' && oppsRes.value) {
        setOpportunities(oppsRes.value.opportunities || oppsRes.value || []);
      }
    } catch (err) {
      console.error('Error fetching skill analysis data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const studentSkills = (profile?.skills || []).map((s) => s.toLowerCase().trim());

  // Aggregate market skill demand across opportunities
  const skillFrequency = {};
  opportunities.forEach((opp) => {
    const reqs = opp.required_skills || [];
    reqs.forEach((skill) => {
      const norm = skill.toLowerCase().trim();
      skillFrequency[norm] = (skillFrequency[norm] || 0) + 1;
    });
  });

  const sortedMarketSkills = Object.entries(skillFrequency)
    .sort((a, b) => b[1] - a[1])
    .map(([skill, count]) => ({
      name: skill,
      count,
      isOwned: studentSkills.includes(skill)
    }));

  const matchedMarketSkills = sortedMarketSkills.filter((s) => s.isOwned);
  const topSkillGaps = sortedMarketSkills.filter((s) => !s.isOwned).slice(0, 10);

  // Overall readiness index
  const totalMarketSignals = Object.keys(skillFrequency).length || 1;
  const coverageRate = Math.min(
    100,
    Math.round((matchedMarketSkills.length / Math.max(8, totalMarketSignals * 0.4)) * 100)
  );

  const handleAddSkill = async (skillToAdd) => {
    const target = (skillToAdd || newSkillInput).trim();
    if (!target) return;
    if (studentSkills.includes(target.toLowerCase())) {
      setNewSkillInput('');
      return;
    }

    setSavingSkill(true);
    try {
      const updatedSkills = [...(profile?.skills || []), target];
      const res = await studentService.updateProfile({ skills: updatedSkills });
      if (res && (res.profile || res)) {
        setProfile(res.profile || res);
      } else {
        setProfile((prev) => ({ ...prev, skills: updatedSkills }));
      }
      setNewSkillInput('');
    } catch (err) {
      console.error('Failed to add skill:', err);
    } finally {
      setSavingSkill(false);
    }
  };

  const handleRemoveSkill = async (skillToRemove) => {
    setSavingSkill(true);
    try {
      const updatedSkills = (profile?.skills || []).filter(
        (s) => s.toLowerCase().trim() !== skillToRemove.toLowerCase().trim()
      );
      await studentService.updateProfile({ skills: updatedSkills });
      setProfile((prev) => ({ ...prev, skills: updatedSkills }));
    } catch (err) {
      console.error('Failed to remove skill:', err);
    } finally {
      setSavingSkill(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Market Intelligence Engine</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Skill Gap & Readiness Analysis
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Real-time benchmarking of your verified competencies against current employer postings on CareerOne.
          </p>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="h-[42px] px-5 rounded-[8px] border border-[#E7E5DF] bg-white hover:bg-[#F7F6F2] text-[#243447] text-xs font-semibold transition shrink-0 inline-flex items-center justify-center gap-2 shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#737B83] ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Signals</span>
        </button>
      </div>

      {loading ? (
        <LoadingState message="Aggregating market intelligence & your skill catalog..." type="skeleton" rows={4} />
      ) : (
        <div className="space-y-6">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#737B83] uppercase tracking-wider">
                  Verified Skills
                </span>
                <div className="w-8 h-8 rounded-full bg-[#39796F]/10 flex items-center justify-center text-[#39796F]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#243447] mt-3">
                {profile?.skills?.length || 0}
              </p>
              <p className="text-xs text-[#737B83] mt-1">
                Active in your profile portfolio
              </p>
            </div>

            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#737B83] uppercase tracking-wider">
                  Market Coverage
                </span>
                <div className="w-8 h-8 rounded-full bg-[#243447]/10 flex items-center justify-center text-[#243447]">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#243447] mt-3">
                {coverageRate}%
              </p>
              <div className="w-full bg-[#F7F6F2] h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-[#39796F] h-full rounded-full transition-all duration-500"
                  style={{ width: `${coverageRate}%` }}
                />
              </div>
            </div>

            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#737B83] uppercase tracking-wider">
                  Identified Skill Gaps
                </span>
                <div className="w-8 h-8 rounded-full bg-[#D58B70]/10 flex items-center justify-center text-[#D58B70]">
                  <AlertCircle className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#D58B70] mt-3">
                {topSkillGaps.length}
              </p>
              <p className="text-xs text-[#737B83] mt-1">
                High-demand tags to target next
              </p>
            </div>
          </div>

          {/* Dual Column Studio */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Column 1: My Profile Skills */}
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E5DF]">
                  <div>
                    <h2 className="text-base font-bold text-[#243447]">
                      Your Active Skills
                    </h2>
                    <p className="text-xs text-[#737B83] mt-0.5">
                      Recruiters evaluate these during eligibility calculations
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-[6px] bg-[#F7F6F2] text-[#243447] border border-[#E7E5DF]">
                    {profile?.skills?.length || 0} skills
                  </span>
                </div>

                {/* Add Skill Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddSkill();
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    placeholder="e.g. Docker, TypeScript, Fastify, PyTorch"
                    className="flex-1 h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] placeholder-[#737B83] focus:outline-none focus:border-[#243447] focus:bg-white transition"
                  />
                  <button
                    type="submit"
                    disabled={savingSkill || !newSkillInput.trim()}
                    className="h-[42px] px-5 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold transition shrink-0 inline-flex items-center gap-1.5 shadow-sm disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add</span>
                  </button>
                </form>

                {/* Skills Cloud */}
                <div className="mt-5">
                  {!profile?.skills || profile.skills.length === 0 ? (
                    <div className="p-6 rounded-[8px] bg-[#F7F6F2] text-center border border-dashed border-[#E7E5DF]">
                      <p className="text-xs text-[#737B83]">
                        No skills recorded in your profile yet. Add your first skill above or choose from the market recommendations.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill, idx) => (
                        <SkillTag
                          key={idx}
                          skill={skill}
                          status="matched"
                          removable={true}
                          onRemove={() => handleRemoveSkill(skill)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E5DF] flex items-center justify-between text-xs text-[#737B83]">
                <span>Manage full education & profile details:</span>
                <Link
                  to="/student/profile"
                  className="inline-flex items-center gap-1 font-semibold text-[#39796F] hover:underline"
                >
                  <span>Edit Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Column 2: Employer Market Demand Gaps */}
            <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E5DF]">
                  <div>
                    <h2 className="text-base font-bold text-[#243447]">
                      Top Market Skill Gaps
                    </h2>
                    <p className="text-xs text-[#737B83] mt-0.5">
                      Required by active recruiters but not currently on your profile
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-[6px] bg-[#D58B70]/10 text-[#D58B70] border border-[#D58B70]/20">
                    High Demand
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {topSkillGaps.length === 0 ? (
                    <div className="p-6 rounded-[8px] bg-[#F0F7F6] text-center border border-[#39796F]/20">
                      <CheckCircle2 className="w-6 h-6 text-[#39796F] mx-auto mb-2" />
                      <p className="text-xs font-semibold text-[#243447]">
                        Outstanding Skill Alignment!
                      </p>
                      <p className="text-xs text-[#737B83] mt-1">
                        Your profile covers the most frequent skill requirements among all live opportunities on the platform.
                      </p>
                    </div>
                  ) : (
                    topSkillGaps.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-[8px] bg-[#F7F6F2] hover:bg-white border border-[#E7E5DF] transition"
                      >
                        <div className="flex items-center gap-2.5">
                          <SkillTag skill={item.name} status="gap" />
                          <span className="text-[11px] text-[#737B83]">
                            in {item.count} open {item.count === 1 ? 'position' : 'positions'}
                          </span>
                        </div>
                        <button
                          onClick={() => handleAddSkill(item.name)}
                          disabled={savingSkill}
                          className="h-[32px] px-3 rounded-[6px] bg-white hover:bg-[#F0F7F6] border border-[#E7E5DF] text-[#39796F] text-xs font-semibold transition inline-flex items-center gap-1 shadow-xs"
                          title="I have this skill - add to my profile"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Profile</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E5DF]">
                <div className="p-3 rounded-[8px] bg-[#F7F6F2] text-xs text-[#737B83] flex items-center justify-between">
                  <span>Want to see open positions matching your skills?</span>
                  <Link
                    to="/explore"
                    className="font-semibold text-[#243447] hover:text-[#39796F] inline-flex items-center gap-1 transition"
                  >
                    <span>Browse Matches</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillAnalysisPage;
