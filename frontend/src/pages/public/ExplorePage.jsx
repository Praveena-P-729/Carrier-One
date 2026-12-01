import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Briefcase, 
  MapPin, 
  DollarSign, 
  CheckCircle2, 
  Bookmark, 
  BookmarkCheck, 
  Filter, 
  Loader2, 
  Sparkles, 
  ArrowRight,
  SlidersHorizontal,
  X
} from 'lucide-react';
import opportunityService from '../../services/opportunityService';
import { useAuth } from '../../context/AuthContext';
import JobCard from '../../components/common/JobCard';
import InternshipCard from '../../components/common/InternshipCard';

export default function ExplorePage() {
  const { isAuthenticated, user } = useAuth();

  const [opportunities, setOpportunities] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedWorkMode, setSelectedWorkMode] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [savedIds, setSavedIds] = useState(new Set());

  // Available Filter Options
  const opportunityTypes = [
    { label: 'All Opportunities', value: '' },
    { label: 'Full-Time', value: 'full_time' },
    { label: 'Internships', value: 'internship' },
    { label: 'Entry Level', value: 'entry_level' },
  ];

  const workModes = [
    { label: 'All Modes', value: '' },
    { label: 'Remote', value: 'remote' },
    { label: 'Hybrid', value: 'hybrid' },
    { label: 'On-Site', value: 'on_site' },
  ];

  const popularSkills = ['Python', 'React', 'FastAPI', 'PostgreSQL', 'SQL', 'Docker', 'Machine Learning'];

  const fetchOpportunities = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchQuery.trim()) params.q = searchQuery.trim();
      if (selectedType) params.opportunity_type = selectedType;
      if (selectedWorkMode) params.work_mode = selectedWorkMode;
      if (selectedSkill) params.skill = selectedSkill;

      const data = await opportunityService.getOpportunities(params);
      setOpportunities(data.items || []);
      setTotalCount(data.total || 0);

      if (isAuthenticated) {
        const saved = await opportunityService.getSavedOpportunities();
        setSavedIds(new Set(saved.map((s) => s.opportunity_id)));
      }
    } catch (err) {
      console.error('Failed to fetch opportunities:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, [selectedType, selectedWorkMode, selectedSkill]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchOpportunities();
  };

  const handleToggleSave = async (oppId) => {
    if (!isAuthenticated) return;
    try {
      if (savedIds.has(oppId)) {
        await opportunityService.unsaveOpportunity(oppId);
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.delete(oppId);
          return next;
        });
      } else {
        await opportunityService.saveOpportunity(oppId);
        setSavedIds((prev) => new Set(prev).add(oppId));
      }
    } catch (err) {
      console.error('Save toggle error:', err);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedType('');
    setSelectedWorkMode('');
    setSelectedSkill('');
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* ── Clean Page Header (NO Oversized Gradient Banner) ── */}
        <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Career Opportunities</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#243447] tracking-tight">
              Explore Internships & Jobs
            </h1>
            <p className="text-xs sm:text-sm text-[#737B83] leading-relaxed">
              Find positions matched to your academic background and skills. Evaluate deterministic eligibility before applying.
            </p>

            {/* Accessible Search Bar: Standardized h-[42px] and rounded-[8px] */}
            <form onSubmit={handleSearchSubmit} className="pt-2 flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B83]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by job title, skill (Python, React), or company..."
                  className="w-full h-[42px] pl-10 pr-4 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#252B32] placeholder-[#737B83] text-sm focus:outline-none focus:border-[#39796F] focus:bg-white transition"
                />
              </div>
              <button
                type="submit"
                className="h-[42px] px-6 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-sm font-semibold transition shrink-0 inline-flex items-center justify-center shadow-[0_1px_2px_rgba(36,52,71,0.02)]"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* ── Discovery Layout: Filter Sidebar + Opportunity Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#39796F]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#243447]">Filters</span>
                </div>
                {(selectedType || selectedWorkMode || selectedSkill || searchQuery) && (
                  <button
                    onClick={resetFilters}
                    className="text-[11px] font-semibold text-[#D58B70] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Opportunity Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#243447] block">Opportunity Type</label>
                <div className="space-y-1">
                  {opportunityTypes.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => setSelectedType(t.value)}
                      className={`w-full text-left px-3 py-2 rounded-[8px] text-xs font-medium transition ${
                        selectedType === t.value
                          ? 'bg-[#F0F7F6] text-[#39796F] font-semibold border border-[#DCEEED]'
                          : 'text-[#737B83] hover:bg-[#F7F6F2] hover:text-[#252B32]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Work Mode */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#243447] block">Work Mode</label>
                <div className="space-y-1">
                  {workModes.map((m) => (
                    <button
                      key={m.value}
                      onClick={() => setSelectedWorkMode(m.value)}
                      className={`w-full text-left px-3 py-2 rounded-[8px] text-xs font-medium transition ${
                        selectedWorkMode === m.value
                          ? 'bg-[#F0F7F6] text-[#39796F] font-semibold border border-[#DCEEED]'
                          : 'text-[#737B83] hover:bg-[#F7F6F2] hover:text-[#252B32]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills Quick Filter */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#243447] block">Required Skills</label>
                <div className="flex flex-wrap gap-1.5">
                  {popularSkills.map((sk) => (
                    <button
                      key={sk}
                      onClick={() => setSelectedSkill(selectedSkill === sk ? '' : sk)}
                      className={`px-2.5 py-1 rounded-[6px] text-[11px] font-medium transition ${
                        selectedSkill === sk
                          ? 'bg-[#39796F] text-white'
                          : 'bg-[#F7F6F2] text-[#737B83] border border-[#E7E5DF] hover:text-[#252B32]'
                      }`}
                    >
                      {sk}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Opportunities Grid (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#737B83] px-1">
              <span>Showing <strong className="font-semibold text-[#252B32]">{opportunities.length}</strong> of {totalCount} open opportunities</span>
              <span className="text-[11px]">All opportunities verified</span>
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-[12px] border border-[#E7E5DF]">
                <Loader2 className="w-6 h-6 animate-spin text-[#39796F]" />
                <span className="text-xs font-medium text-[#737B83]">Searching active opportunities...</span>
              </div>
            ) : opportunities.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-[12px] border border-[#E7E5DF] p-8 space-y-3">
                <div className="w-10 h-10 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#737B83] flex items-center justify-center mx-auto">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#243447]">No opportunities match your filter</h3>
                <p className="text-xs text-[#737B83] max-w-sm mx-auto">
                  Try clearing some filter options or search for a different skill or role title.
                </p>
                <button
                  onClick={resetFilters}
                  className="h-[42px] px-5 rounded-[8px] bg-[#243447] text-white text-sm font-semibold hover:bg-[#1D2A3A] transition"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {opportunities.map((opp) => {
                  const isInternship = opp.opportunity_type === 'internship';
                  return isInternship ? (
                    <InternshipCard
                      key={opp.id}
                      internship={opp}
                      isSaved={savedIds.has(opp.id)}
                      onToggleSave={isAuthenticated && user?.role === 'student' ? handleToggleSave : undefined}
                    />
                  ) : (
                    <JobCard
                      key={opp.id}
                      job={opp}
                      isSaved={savedIds.has(opp.id)}
                      onToggleSave={isAuthenticated && user?.role === 'student' ? handleToggleSave : undefined}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
