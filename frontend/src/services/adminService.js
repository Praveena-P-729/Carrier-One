import api from './api';

export const adminService = {
  getStats: async () => {
    const response = await api.get('/api/v1/admin/stats');
    return response.data;
  },

  getUsers: async (role) => {
    const params = role ? { role } : {};
    const response = await api.get('/api/v1/admin/users', { params });
    return response.data;
  },

  toggleUserStatus: async (userId) => {
    const response = await api.patch(`/api/v1/admin/users/${userId}/toggle-status`);
    return response.data;
  },

  getCompanies: async () => {
    const response = await api.get('/api/v1/admin/companies');
    return response.data;
  },

  toggleCompanyVerification: async (companyId) => {
    const response = await api.patch(`/api/v1/admin/companies/${companyId}/verify`);
    return response.data;
  },

  getOpportunities: async () => {
    const response = await api.get('/api/v1/admin/opportunities');
    return response.data;
  },

  toggleOpportunityStatus: async (opportunityId) => {
    const response = await api.patch(`/api/v1/admin/opportunities/${opportunityId}/toggle-status`);
    return response.data;
  },

  getAuditLogs: async () => {
    const response = await api.get('/api/v1/admin/audit-logs');
    return response.data;
  },
};

export default adminService;
