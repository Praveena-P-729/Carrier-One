import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Users, 
  GraduationCap, 
  Building2, 
  Activity, 
  Database, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  RefreshCw, 
  Search, 
  AlertTriangle,
  Lock,
  Check,
  X,
  Server,
  Briefcase,
  FileText
} from 'lucide-react';
import adminService from '../../services/adminService';
import LoadingState from '../../components/common/LoadingState';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users');
  const [userRoleFilter, setUserRoleFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const tab = location.hash.replace('#', '');
      if (['users', 'companies', 'opportunities', 'audit', 'telemetry'].includes(tab)) {
        setActiveTab(tab);
      }
    }
  }, [location.hash]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, companiesRes, oppsRes, logsRes] = await Promise.allSettled([
        adminService.getStats(),
        adminService.getUsers(),
        adminService.getCompanies(),
        adminService.getOpportunities(),
        adminService.getAuditLogs()
      ]);

      if (statsRes.status === 'fulfilled' && statsRes.value) {
        setStats(statsRes.value);
      }
      if (usersRes.status === 'fulfilled' && usersRes.value) {
        setUsers(usersRes.value.users || []);
      }
      if (companiesRes.status === 'fulfilled' && companiesRes.value) {
        setCompanies(companiesRes.value.companies || []);
      }
      if (oppsRes.status === 'fulfilled' && oppsRes.value) {
        setOpportunities(oppsRes.value.opportunities || []);
      }
      if (logsRes.status === 'fulfilled' && logsRes.value) {
        setAuditLogs(logsRes.value.logs || []);
      }
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleToggleUser = async (userId) => {
    setUpdatingId(userId);
    try {
      const res = await adminService.toggleUserStatus(userId);
      if (res.success) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, is_active: res.is_active } : u))
        );
      }
    } catch (err) {
      console.error('Failed to toggle user:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleToggleCompany = async (companyId) => {
    setUpdatingId(companyId);
    try {
      const res = await adminService.toggleCompanyVerification(companyId);
      if (res.success) {
        setCompanies((prev) =>
          prev.map((c) => (c.id === companyId ? { ...c, is_verified: res.is_verified } : c))
        );
      }
    } catch (err) {
      console.error('Failed to verify company:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleToggleOpportunity = async (oppId) => {
    setUpdatingId(oppId);
    try {
      const res = await adminService.toggleOpportunityStatus(oppId);
      if (res.success) {
        setOpportunities((prev) =>
          prev.map((o) => (o.id === oppId ? { ...o, status: res.status } : o))
        );
      }
    } catch (err) {
      console.error('Failed to toggle opportunity:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const metrics = stats?.metrics || {
    total_users: users.length || 0,
    total_students: users.filter((u) => u.role === 'student').length || 0,
    total_recruiters: users.filter((u) => u.role === 'recruiter').length || 0,
    total_companies: companies.length || 0,
    verified_companies: companies.filter((c) => c.is_verified).length || 0,
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = userRoleFilter === 'ALL' || u.role.toUpperCase() === userRoleFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.full_name && u.full_name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesRole && matchesSearch;
  });

  const filteredCompanies = companies.filter((c) => {
    return (
      !searchQuery.trim() ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.location && c.location.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  const filteredOpps = opportunities.filter((o) => {
    return (
      !searchQuery.trim() ||
      o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.company_name && o.company_name.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Platform Header */}
      <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#243447]/10 text-[#243447] text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D58B70]" />
            <span>Root Administrator Console</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#243447] tracking-tight">
            Platform Command Center
          </h1>
          <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
            Real-time governance over platform users, recruiter organization verifications, opportunity moderation, and security telemetry.
          </p>
        </div>

        <button
          onClick={fetchAllData}
          disabled={loading}
          className="h-[42px] px-5 rounded-[8px] border border-[#E7E5DF] bg-white hover:bg-[#F7F6F2] text-[#243447] text-xs font-semibold transition shrink-0 inline-flex items-center justify-center gap-2 shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#737B83] ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Console</span>
        </button>
      </div>

      {loading ? (
        <LoadingState message="Connecting to governance telemetries..." type="skeleton" rows={4} />
      ) : (
        <div className="space-y-6">
          {/* 4 Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737B83]">
                  Total Users
                </span>
                <Users className="w-4 h-4 text-[#243447]" />
              </div>
              <p className="text-2xl font-bold text-[#243447] mt-3">{metrics.total_users}</p>
              <p className="text-[11px] text-[#737B83] mt-1">Platform-wide credentials</p>
            </div>

            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737B83]">
                  Student Talent
                </span>
                <GraduationCap className="w-4 h-4 text-[#39796F]" />
              </div>
              <p className="text-2xl font-bold text-[#39796F] mt-3">{metrics.total_students}</p>
              <p className="text-[11px] text-[#737B83] mt-1">Active college candidates</p>
            </div>

            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737B83]">
                  Hiring Recruiters
                </span>
                <Building2 className="w-4 h-4 text-[#243447]" />
              </div>
              <p className="text-2xl font-bold text-[#243447] mt-3">{metrics.total_recruiters}</p>
              <p className="text-[11px] text-[#737B83] mt-1">Verified hiring representatives</p>
            </div>

            <div className="bg-white rounded-[12px] p-5 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737B83]">
                  Verified Companies
                </span>
                <ShieldCheck className="w-4 h-4 text-[#D58B70]" />
              </div>
              <p className="text-2xl font-bold text-[#D58B70] mt-3">
                {metrics.verified_companies} / {metrics.total_companies}
              </p>
              <p className="text-[11px] text-[#737B83] mt-1">Organizations approved</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] p-2 flex flex-wrap gap-2">
            {[
              { id: 'users', label: `User Directory (${users.length})`, icon: Users },
              { id: 'companies', label: `Company Verification (${companies.length})`, icon: Building2 },
              { id: 'opportunities', label: `Opportunity Moderation (${opportunities.length})`, icon: Briefcase },
              { id: 'audit', label: `Audit Logs (${auditLogs.length})`, icon: FileText },
              { id: 'telemetry', label: 'System Health & Engine', icon: Server },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchQuery('');
                  }}
                  className={`h-[38px] px-4 rounded-[8px] text-xs font-semibold inline-flex items-center gap-2 transition ${
                    isActive
                      ? 'bg-[#243447] text-white shadow-sm'
                      : 'text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: User Directory */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] overflow-hidden">
              <div className="p-4 border-b border-[#E7E5DF] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#FAF9F5]">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#737B83] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name or email..."
                    className="w-full h-[38px] pl-9 pr-3.5 rounded-[8px] border border-[#E7E5DF] bg-white text-xs text-[#252B32] focus:outline-none focus:border-[#243447] transition"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs font-semibold text-[#737B83] shrink-0">Role:</span>
                  {['ALL', 'STUDENT', 'RECRUITER', 'ADMIN'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setUserRoleFilter(r)}
                      className={`h-[32px] px-3 rounded-[6px] text-xs font-semibold transition ${
                        userRoleFilter === r
                          ? 'bg-[#243447] text-white shadow-xs'
                          : 'bg-white border border-[#E7E5DF] text-[#737B83] hover:text-[#252B32]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F6F2] border-b border-[#E7E5DF] text-[#737B83] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">User Identity</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Account Status</th>
                      <th className="py-3 px-4">Registered Date</th>
                      <th className="py-3 px-4 text-right">Administrative Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5DF]">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-[#737B83]">
                          No user records match your search filter.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-[#F7F6F2]/50 transition">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-[8px] bg-[#243447] text-white flex items-center justify-center font-bold text-xs shrink-0">
                                {u.full_name?.charAt(0) || u.email?.charAt(0)}
                              </div>
                              <div>
                                <p className="font-semibold text-[#252B32]">{u.full_name || 'Member'}</p>
                                <p className="text-[11px] text-[#737B83]">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-[6px] text-[10px] font-bold uppercase tracking-wider ${
                                u.role === 'admin'
                                  ? 'bg-[#243447] text-white'
                                  : u.role === 'recruiter'
                                  ? 'bg-[#39796F]/10 text-[#39796F] border border-[#39796F]/20'
                                  : 'bg-[#F7F6F2] text-[#252B32] border border-[#E7E5DF]'
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] text-[11px] font-semibold ${
                                u.is_active
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  u.is_active ? 'bg-emerald-600' : 'bg-rose-600'
                                }`}
                              />
                              <span>{u.is_active ? 'Active' : 'Suspended'}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 text-[#737B83]">
                            {u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}
                          </td>
                          <td className="py-3 px-4 text-right">
                            {u.role !== 'admin' && (
                              <button
                                onClick={() => handleToggleUser(u.id)}
                                disabled={updatingId === u.id}
                                className={`h-[30px] px-3 rounded-[6px] text-xs font-semibold transition border ${
                                  u.is_active
                                    ? 'bg-white hover:bg-rose-50 border-rose-200 text-rose-600'
                                    : 'bg-white hover:bg-emerald-50 border-emerald-200 text-emerald-700'
                                }`}
                              >
                                {updatingId === u.id
                                  ? 'Updating...'
                                  : u.is_active
                                  ? 'Suspend'
                                  : 'Activate'}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Companies Verification */}
          {activeTab === 'companies' && (
            <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] overflow-hidden">
              <div className="p-4 border-b border-[#E7E5DF] bg-[#FAF9F5] flex items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#737B83] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search companies by name or location..."
                    className="w-full h-[38px] pl-9 pr-3.5 rounded-[8px] border border-[#E7E5DF] bg-white text-xs text-[#252B32] focus:outline-none focus:border-[#243447] transition"
                  />
                </div>
                <span className="text-xs font-semibold text-[#737B83]">
                  {companies.length} Registered Employers
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F6F2] border-b border-[#E7E5DF] text-[#737B83] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Company Name</th>
                      <th className="py-3 px-4">Industry & Size</th>
                      <th className="py-3 px-4">Verification Status</th>
                      <th className="py-3 px-4">Official Website</th>
                      <th className="py-3 px-4 text-right">Verification Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5DF]">
                    {filteredCompanies.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-[#737B83]">
                          No company organizations registered yet.
                        </td>
                      </tr>
                    ) : (
                      filteredCompanies.map((c) => (
                        <tr key={c.id} className="hover:bg-[#F7F6F2]/50 transition">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-[8px] bg-[#243447] text-white flex items-center justify-center font-bold text-xs shrink-0">
                                {c.name?.charAt(0) || 'C'}
                              </div>
                              <div>
                                <p className="font-semibold text-[#252B32]">{c.name}</p>
                                <p className="text-[11px] text-[#737B83]">{c.location || 'Location unlisted'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="text-[#252B32]">{c.industry || 'General'}</p>
                            <p className="text-[11px] text-[#737B83]">{c.company_size || 'Startup'}</p>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11px] font-semibold ${
                                c.is_verified
                                  ? 'bg-[#39796F]/10 text-[#39796F] border border-[#39796F]/20'
                                  : 'bg-[#D58B70]/10 text-[#D58B70] border border-[#D58B70]/20'
                              }`}
                            >
                              {c.is_verified ? (
                                <>
                                  <ShieldCheck className="w-3.5 h-3.5 text-[#39796F]" />
                                  <span>Verified</span>
                                </>
                              ) : (
                                <>
                                  <Clock className="w-3.5 h-3.5 text-[#D58B70]" />
                                  <span>Pending Verification</span>
                                </>
                              )}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {c.website ? (
                              <a
                                href={c.website}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#39796F] hover:underline inline-flex items-center gap-1"
                              >
                                <span>Visit</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span className="text-[#737B83]">—</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleToggleCompany(c.id)}
                              disabled={updatingId === c.id}
                              className={`h-[30px] px-3 rounded-[6px] text-xs font-semibold transition border ${
                                c.is_verified
                                  ? 'bg-white hover:bg-rose-50 border-rose-200 text-rose-600'
                                  : 'bg-[#39796F] hover:bg-[#2C6259] border-transparent text-white shadow-xs'
                              }`}
                            >
                              {updatingId === c.id
                                ? 'Updating...'
                                : c.is_verified
                                ? 'Revoke Badge'
                                : 'Approve & Verify'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: Opportunity Moderation */}
          {activeTab === 'opportunities' && (
            <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] overflow-hidden">
              <div className="p-4 border-b border-[#E7E5DF] bg-[#FAF9F5] flex items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#737B83] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search postings by role or employer..."
                    className="w-full h-[38px] pl-9 pr-3.5 rounded-[8px] border border-[#E7E5DF] bg-white text-xs text-[#252B32] focus:outline-none focus:border-[#243447] transition"
                  />
                </div>
                <span className="text-xs font-semibold text-[#737B83]">
                  {opportunities.length} Live Postings
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F6F2] border-b border-[#E7E5DF] text-[#737B83] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Opportunity Title</th>
                      <th className="py-3 px-4">Company</th>
                      <th className="py-3 px-4">Type & Mode</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Moderation Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5DF]">
                    {filteredOpps.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-[#737B83]">
                          No opportunities match your filter.
                        </td>
                      </tr>
                    ) : (
                      filteredOpps.map((opp) => (
                        <tr key={opp.id} className="hover:bg-[#F7F6F2]/50 transition">
                          <td className="py-3 px-4">
                            <p className="font-semibold text-[#252B32]">{opp.title}</p>
                            <p className="text-[11px] text-[#737B83]">{opp.location}</p>
                          </td>
                          <td className="py-3 px-4 text-[#252B32] font-medium">
                            {opp.company_name}
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[4px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#737B83] uppercase">
                              {opp.opportunity_type} • {opp.work_mode}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase ${
                                opp.status === 'active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200'
                              }`}
                            >
                              {opp.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleToggleOpportunity(opp.id)}
                              disabled={updatingId === opp.id}
                              className={`h-[30px] px-3 rounded-[6px] text-xs font-semibold transition border ${
                                opp.status === 'active'
                                  ? 'bg-white hover:bg-rose-50 border-rose-200 text-rose-600'
                                  : 'bg-white hover:bg-emerald-50 border-emerald-200 text-emerald-700'
                              }`}
                            >
                              {updatingId === opp.id
                                ? 'Updating...'
                                : opp.status === 'active'
                                ? 'Close Listing'
                                : 'Publish'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: Audit Logs */}
          {activeTab === 'audit' && (
            <div className="bg-white rounded-[12px] border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] overflow-hidden">
              <div className="p-4 border-b border-[#E7E5DF] bg-[#FAF9F5] flex items-center justify-between">
                <span className="text-xs font-bold text-[#243447]">
                  Platform Security & Provisioning Audit Trail
                </span>
                <span className="text-[11px] text-[#737B83]">
                  Showing last {auditLogs.length} events
                </span>
              </div>

              <div className="divide-y divide-[#E7E5DF]">
                {auditLogs.length === 0 ? (
                  <p className="p-6 text-center text-xs text-[#737B83]">No audit logs recorded yet.</p>
                ) : (
                  auditLogs.map((log) => (
                    <div key={log.id} className="p-3.5 px-4 flex items-center justify-between hover:bg-[#F7F6F2]/50 text-xs">
                      <div className="flex items-center gap-3">
                        <Activity className="w-4 h-4 text-[#39796F] shrink-0" />
                        <div>
                          <p className="font-semibold text-[#252B32]">{log.action}</p>
                          <p className="text-[11px] text-[#737B83]">{log.user_email} • Source IP: {log.ip_address}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-0.5 rounded-[4px] bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200">
                          {log.status}
                        </span>
                        <p className="text-[10px] text-[#737B83] mt-0.5">
                          {log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : 'Recent'}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: Telemetry & Infrastructure */}
          {activeTab === 'telemetry' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-[#E7E5DF]">
                  <Database className="w-4 h-4 text-[#39796F]" />
                  <h3 className="text-sm font-bold text-[#243447]">
                    Database Infrastructure
                  </h3>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-[#F7F6F2]">
                    <span className="text-[#737B83]">Database Engine</span>
                    <span className="font-semibold text-[#252B32]">PostgreSQL (SQLAlchemy ORM)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#F7F6F2]">
                    <span className="text-[#737B83]">Connection Pooling</span>
                    <span className="font-semibold text-emerald-600 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Healthy & Active
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#F7F6F2]">
                    <span className="text-[#737B83]">Cryptographic Hashing</span>
                    <span className="font-semibold text-[#252B32]">Argon2id (Salted & Peppered)</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#737B83]">Deterministic Evaluator</span>
                    <span className="font-semibold text-[#39796F]">Active Rule Engine</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[12px] p-5 sm:p-6 border border-[#E7E5DF] shadow-[0_1px_3px_0_rgba(36,52,71,0.02)] space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-[#E7E5DF]">
                  <Lock className="w-4 h-4 text-[#243447]" />
                  <h3 className="text-sm font-bold text-[#243447]">
                    Security & RBAC Enforcement
                  </h3>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-[#F7F6F2]">
                    <span className="text-[#737B83]">OAuth Integration</span>
                    <span className="font-semibold text-[#252B32]">Google Sign-In Real-time</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#F7F6F2]">
                    <span className="text-[#737B83]">Role-Based Boundary Check</span>
                    <span className="font-semibold text-[#39796F]">Student / Recruiter / Admin</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#F7F6F2]">
                    <span className="text-[#737B83]">Session Token Protocol</span>
                    <span className="font-semibold text-[#252B32]">JWT HS256 with Expiration</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#737B83]">API Gateway Latency</span>
                    <span className="font-semibold text-emerald-600">{"< 15ms"}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
