import api from './api';

export const opportunityService = {
  // Discovery & Search
  getOpportunities: async (params = {}) => {
    const res = await api.get('/api/opportunities', { params });
    return res.data;
  },

  getOpportunityById: async (id) => {
    const res = await api.get(`/api/opportunities/${id}`);
    return res.data;
  },

  // Deterministic Eligibility Checker
  checkEligibility: async (opportunityId) => {
    const res = await api.get(`/api/eligibility/check/${opportunityId}`);
    return res.data;
  },

  // Bookmarks / Saved Opportunities
  getSavedOpportunities: async () => {
    const res = await api.get('/api/saved-opportunities');
    return res.data;
  },

  saveOpportunity: async (opportunityId) => {
    const res = await api.post(`/api/saved-opportunities/${opportunityId}`);
    return res.data;
  },

  unsaveOpportunity: async (opportunityId) => {
    await api.delete(`/api/saved-opportunities/${opportunityId}`);
    return true;
  },

  // Applications Management & Funnel
  applyToOpportunity: async (payload) => {
    const res = await api.post('/api/applications', payload);
    return res.data;
  },

  getMyApplications: async () => {
    const res = await api.get('/api/applications/my-applications');
    return res.data;
  },

  getApplicationMetrics: async () => {
    const res = await api.get('/api/applications/metrics');
    return res.data;
  },

  updateApplication: async (applicationId, payload) => {
    const res = await api.patch(`/api/applications/${applicationId}`, payload);
    return res.data;
  },

  // Recruiter Operations
  createOpportunity: async (payload) => {
    const res = await api.post('/api/recruiter-ops/opportunities', payload);
    return res.data;
  },

  getRecruiterOpportunities: async () => {
    const res = await api.get('/api/recruiter-ops/opportunities');
    return res.data;
  },

  getOpportunityApplicants: async (opportunityId) => {
    const res = await api.get(`/api/recruiter-ops/opportunities/${opportunityId}/applicants`);
    return res.data;
  },

  updateApplicantStatus: async (applicationId, payload) => {
    const res = await api.patch(`/api/recruiter-ops/applicants/${applicationId}/status`, payload);
    return res.data;
  },
};

export default opportunityService;
