import api from './api';

export const recruiterService = {
  getProfile: async () => {
    const response = await api.get('/api/v1/recruiters/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/api/v1/recruiters/profile', profileData);
    return response.data;
  },

  getMyOpportunities: async () => {
    const response = await api.get('/api/v1/recruiter/opportunities');
    return response.data;
  },

  createOpportunity: async (data) => {
    const response = await api.post('/api/v1/recruiter/opportunities', data);
    return response.data;
  },

  getOpportunityApplicants: async (opportunityId) => {
    const response = await api.get(`/api/v1/recruiter/opportunities/${opportunityId}/applicants`);
    return response.data;
  },

  updateApplicantStatus: async (applicationId, payload) => {
    const response = await api.patch(`/api/v1/recruiter/applicants/${applicationId}/status`, payload);
    return response.data;
  },
};

export default recruiterService;
