import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Plus, 
  Users, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Eye, 
  Filter, 
  Search,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import recruiterService from '../../services/recruiterService';
import LoadingState from '../../components/common/LoadingState';
import EmptyState from '../../components/common/EmptyState';

export const ManageOpportunitiesPage = () => {
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchOpps = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await recruiterService.getMyOpportunities();
      setOpportunities(data || []);
    } catch (err) {
      console.error('Failed to load company opportunities:', err);
      setError('Could not load opportunities from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpps();
  }, []);

  const filteredOpps = opportunities.filter((opp) => {
    const matchesType = filterType === 'all' || opp.opportunity_type === filterType;
    const matchesSearch = 
      !searchQuery.trim() ||
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Opportunity Management</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Organization Postings & Roles
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Monitor, edit, and review candidate pipelines for all active job and internship postings.
          </p>
        </div>

        <Link
          to="/recruiter/post-opportunity"
          className="h-[42px] px-5 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold transition shrink-0 inline-flex items-center justify-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4 text-[#D58B70]" />
          <span>Post New Opportunity</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-[12px] p-4 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#737B83] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your postings by title or location..."
            className="w-full h-[38px] pl-9 pr-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] focus:bg-white transition"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-semibold text-[#737B83] shrink-0">Filter Type:</span>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="h-[38px] px-3 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-xs text-[#252B32] focus:outline-none focus:border-[#243447] transition"
          >
            <option value="all">All Opportunities ({opportunities.length})</option>
            <option value="internship">Internships</option>
            <option value="job">Full-time Jobs</option>
          </select>
        </div>
      </div>

      {/* Opportunity Listings Content */}
      {loading ? (
        <LoadingState message="Retrieving your organization's opportunities..." type="skeleton" rows={3} />
      ) : opportunities.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No opportunities posted yet"
          description="Your organization has not published any jobs or internships on CareerOne yet. Create your first opening to attract verified student candidates."
          actionLabel="Publish First Opportunity"
          onAction={() => navigate('/recruiter/post-opportunity')}
        />
      ) : filteredOpps.length === 0 ? (
        <div className="bg-white rounded-[12px] p-8 text-center border border-[#E7E5DF]">
          <p className="text-xs text-[#737B83]">No postings match your search filter criteria.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOpps.map((opp) => {
            const isInternship = opp.opportunity_type === 'internship';
            return (
              <div
                key={opp.id}
                className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] hover:border-[#243447]/30 transition flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-[6px] ${
                        isInternship
                          ? 'bg-[#39796F]/10 text-[#39796F] border border-[#39796F]/20'
                          : 'bg-[#243447]/10 text-[#243447] border border-[#243447]/20'
                      }`}
                    >
                      {isInternship ? 'Internship' : 'Full-time Position'}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-[6px] bg-[#F7F6F2] text-[#737B83] border border-[#E7E5DF]">
                      {opp.work_mode ? opp.work_mode.toUpperCase() : 'ON-SITE'}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[6px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-[#243447] truncate">
                    {opp.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#737B83]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#39796F]" />
                      <span>{opp.location}</span>
                    </div>
                    {opp.salary_or_stipend && (
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-[#39796F]" />
                        <span>{opp.salary_or_stipend}</span>
                      </div>
                    )}
                    {opp.application_deadline && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#D58B70]" />
                        <span>Deadline: {new Date(opp.application_deadline).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#E7E5DF]">
                  <Link
                    to={`/opportunities/${opp.id}`}
                    target="_blank"
                    className="h-[38px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] hover:bg-[#E7E5DF] text-[#243447] text-xs font-semibold transition inline-flex items-center gap-1.5"
                    title="View public student listing"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#737B83]" />
                    <span>View Listing</span>
                  </Link>

                  <Link
                    to={`/recruiter/applications?oppId=${opp.id}`}
                    className="h-[38px] px-4 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold transition inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <Users className="w-3.5 h-3.5 text-[#D58B70]" />
                    <span>Review Candidates</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ManageOpportunitiesPage;
