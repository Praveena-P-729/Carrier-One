import React, { useState, useEffect } from 'react';
import { Bookmark, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import opportunityService from '../../services/opportunityService';
import JobCard from '../../components/common/JobCard';
import InternshipCard from '../../components/common/InternshipCard';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';

export const SavedOpportunitiesPage = () => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSaved = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await opportunityService.getSavedOpportunities();
      setSavedItems(data || []);
    } catch (err) {
      console.error('Failed to load saved opportunities:', err);
      setError('Could not load saved bookmarks from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleRemove = async (oppId) => {
    try {
      await opportunityService.unsaveOpportunity(oppId);
      setSavedItems((prev) => prev.filter((item) => (item.opportunity_id || item.opportunity?.id) !== oppId));
    } catch (err) {
      console.error('Failed to remove bookmark:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#F0F7F6] text-[#39796F] text-xs font-semibold mb-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved Bookmarks</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Saved Opportunities
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Review and apply to internships and jobs you've shortlisted for later consideration.
          </p>
        </div>
        <Link
          to="/explore"
          className="h-[42px] px-5 rounded-[8px] bg-[#243447] hover:bg-[#1D2A3A] text-white text-xs font-semibold transition shrink-0 inline-flex items-center justify-center gap-1.5 shadow-sm"
        >
          <span>Explore More</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#D58B70]" />
        </Link>
      </div>

      {/* Main Content */}
      {loading ? (
        <LoadingState message="Retrieving your bookmarked opportunities..." type="skeleton" rows={3} />
      ) : savedItems.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved opportunities yet"
          description="When you discover positions you're interested in on the Explore catalog, click the bookmark icon to save them here."
          actionLabel="Browse Open Opportunities"
          onAction={() => window.location.assign('/explore')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedItems.map((item) => {
            const opp = item.opportunity || item;
            const isInternship = opp.opportunity_type === 'internship';
            return isInternship ? (
              <InternshipCard
                key={opp.id}
                internship={opp}
                isSaved={true}
                onToggleSave={handleRemove}
              />
            ) : (
              <JobCard
                key={opp.id}
                job={opp}
                isSaved={true}
                onToggleSave={handleRemove}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SavedOpportunitiesPage;
