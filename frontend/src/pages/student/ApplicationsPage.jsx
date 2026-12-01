import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Plus, 
  ExternalLink, 
  Loader2, 
  AlertCircle, 
  TrendingUp, 
  X, 
  Edit3, 
  ChevronRight,
  Filter
} from 'lucide-react';
import opportunityService from '../../services/opportunityService';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [metrics, setMetrics] = useState({
    total_applications: 0,
    active_applications: 0,
    interviews: 0,
    offers: 0,
    rejections: 0,
    selection_rate_percent: 0,
  });
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [showExternalModal, setShowExternalModal] = useState(false);
  const [externalForm, setExternalForm] = useState({
    opportunity_id: '',
    notes: '',
  });
  const [opportunitiesList, setOpportunitiesList] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [apps, met, opps] = await Promise.all([
        opportunityService.getMyApplications(),
        opportunityService.getApplicationMetrics(),
        opportunityService.getOpportunities({ limit: 50 }),
      ]);
      setApplications(apps);
      setMetrics(met);
      setOpportunitiesList(opps.items || []);
    } catch (err) {
      console.error('Failed to load applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRecordExternal = async (e) => {
    e.preventDefault();
    if (!externalForm.opportunity_id) return;
    try {
      await opportunityService.applyToOpportunity({
        opportunity_id: externalForm.opportunity_id,
        notes: externalForm.notes || 'Recorded from company portal application.',
        is_external: 'yes',
      });
      setShowExternalModal(false);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to record external application.');
    }
  };

  const filteredApps = applications.filter((app) => {
    if (filterStatus === 'ALL') return true;
    return app.status.toUpperCase() === filterStatus;
  });

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'selected':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'interview':
      case 'assessment':
        return 'bg-[#39796F]/10 text-[#39796F] border-[#39796F]/20';
      case 'rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-[#243447]/10 text-[#243447] border-[#243447]/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#243447] tracking-tight">Application Tracker</h1>
          <p className="text-sm text-[#737B83] mt-1">
            Track and manage your submitted applications, stage progressions, and interview schedules.
          </p>
        </div>

        <button
          onClick={() => setShowExternalModal(true)}
          className="h-[42px] px-5 rounded-[8px] bg-[#243447] text-white text-sm font-semibold hover:bg-[#1D2A3A] shadow-[0_1px_2px_rgba(36,52,71,0.02)] transition shrink-0 inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Record Application</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
          <div className="text-xs font-semibold text-[#737B83]">Total Applied</div>
          <div className="text-xl sm:text-2xl font-bold text-[#243447] mt-1">{metrics.total_applications}</div>
        </div>
        <div className="bg-white p-5 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
          <div className="text-xs font-semibold text-[#737B83]">Interviews Active</div>
          <div className="text-xl sm:text-2xl font-bold text-[#39796F] mt-1">{metrics.interviews}</div>
        </div>
        <div className="bg-white p-5 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
          <div className="text-xs font-semibold text-[#737B83]">Offers Received</div>
          <div className="text-xl sm:text-2xl font-bold text-emerald-600 mt-1">{metrics.offers}</div>
        </div>
        <div className="bg-white p-5 rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
          <div className="text-xs font-semibold text-[#737B83]">Selection Rate</div>
          <div className="text-xl sm:text-2xl font-bold text-[#D58B70] mt-1">{metrics.selection_rate_percent}%</div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E7E5DF] pb-3 text-xs overflow-x-auto">
        {['ALL', 'APPLIED', 'INTERVIEW', 'SELECTED', 'REJECTED'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`h-[36px] px-4 rounded-[8px] font-semibold text-xs transition whitespace-nowrap inline-flex items-center justify-center ${
              filterStatus === st
                ? 'bg-[#243447] text-white shadow-[0_1px_2px_rgba(36,52,71,0.02)]'
                : 'text-[#737B83] hover:text-[#252B32] hover:bg-white border border-transparent hover:border-[#E7E5DF]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-2 bg-white rounded-[12px] border border-[#E7E5DF]">
          <Loader2 className="w-6 h-6 animate-spin text-[#39796F]" />
          <span className="text-xs text-[#737B83]">Loading your applications...</span>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-[12px] border border-[#E7E5DF] p-8 space-y-3">
          <div className="w-12 h-12 rounded-[10px] bg-[#39796F]/10 text-[#39796F] flex items-center justify-center mx-auto">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#243447]">No applications found in this stage</h3>
          <p className="text-xs text-[#737B83] max-w-sm mx-auto">
            Explore verified opportunities and submit your first application with CareerOne 1-click apply.
          </p>
          <Link
            to="/explore"
            className="h-[42px] px-5 rounded-[8px] bg-[#243447] text-white text-sm font-semibold hover:bg-[#1D2A3A] transition inline-flex items-center gap-1.5"
          >
            <span>Explore Opportunities</span>
            <ChevronRight className="w-4 h-4 text-[#D58B70]" />
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] overflow-hidden divide-y divide-[#E7E5DF]">
          {filteredApps.map((app) => (
            <div key={app.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F6F2]/50 transition">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-[#243447] text-white font-bold flex items-center justify-center text-sm shadow-sm shrink-0">
                  {app.opportunity.company?.name ? app.opportunity.company.name.charAt(0) : 'C'}
                </div>
                <div>
                  <Link
                    to={`/opportunities/${app.opportunity_id}`}
                    className="text-sm font-bold text-[#243447] hover:text-[#39796F] transition"
                  >
                    {app.opportunity.title}
                  </Link>
                  <div className="text-xs text-[#737B83] font-normal">
                    {app.opportunity.company?.name} · Applied on {new Date(app.application_date).toLocaleDateString()}
                  </div>
                  {app.notes && (
                    <div className="text-[11px] text-[#737B83] mt-1 italic">
                      "{app.notes}"
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <span className={`px-3 py-1 rounded-[8px] text-[11px] font-semibold uppercase tracking-wider border ${getStatusBadge(app.status)}`}>
                  {app.status}
                </span>

                <Link
                  to={`/opportunities/${app.opportunity_id}`}
                  className="p-2 text-[#737B83] hover:text-[#243447] rounded-[8px] hover:bg-[#F7F6F2] transition"
                  title="View Opportunity"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Record External Application Modal */}
      {showExternalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-white rounded-[12px] shadow-xl border border-[#E7E5DF] overflow-hidden text-[#252B32] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
              <h3 className="text-base font-bold text-[#243447]">Record Application</h3>
              <button onClick={() => setShowExternalModal(false)} className="w-8 h-8 rounded-full flex items-center justify-center text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRecordExternal} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#252B32] mb-1">Select Opportunity *</label>
                <select
                  required
                  value={externalForm.opportunity_id}
                  onChange={(e) => setExternalForm({ ...externalForm, opportunity_id: e.target.value })}
                  className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm font-medium text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                >
                  <option value="">-- Choose Opportunity --</option>
                  {opportunitiesList.map((opp) => (
                    <option key={opp.id} value={opp.id}>
                      {opp.title} ({opp.company?.name || 'Company'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#252B32] mb-1">Personal Notes (optional)</label>
                <textarea
                  rows={3}
                  value={externalForm.notes}
                  onChange={(e) => setExternalForm({ ...externalForm, notes: e.target.value })}
                  placeholder="e.g. Applied via company website careers portal. Referral by alumni."
                  className="w-full p-3 rounded-[8px] border border-[#E7E5DF] bg-[#F7F6F2] text-sm font-medium text-[#252B32] focus:border-[#39796F] focus:bg-white outline-none transition"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExternalModal(false)}
                  className="h-[42px] px-5 rounded-[8px] border border-[#E7E5DF] text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2] font-semibold text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[42px] px-6 rounded-[8px] bg-[#243447] text-white font-semibold text-sm hover:bg-[#1D2A3A] shadow-[0_1px_2px_rgba(36,52,71,0.02)] transition"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
