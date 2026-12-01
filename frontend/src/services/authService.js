import api from './api';

export const authService = {
  // Dedicated Student Authentication
  studentRegister: async (data) => {
    const response = await api.post('/api/auth/student/register', data);
    return response.data;
  },

  studentLogin: async (credentials) => {
    const response = await api.post('/api/auth/student/login', credentials);
    return response.data;
  },

  // Dedicated Hiring Team Authentication
  recruiterRegister: async (data) => {
    const response = await api.post('/api/auth/recruiter/register', data);
    return response.data;
  },

  recruiterLogin: async (credentials) => {
    const response = await api.post('/api/auth/recruiter/login', credentials);
    return response.data;
  },

  // Google OAuth Authentication & First-Time Onboarding
  googleAuth: async ({ id_token, intended_portal }) => {
    const response = await api.post('/api/auth/google', {
      id_token,
      intended_portal: intended_portal || 'student',
    });
    return response.data;
  },

  googleOnboard: async (payload) => {
    const response = await api.post('/api/auth/google/onboard', payload);
    return response.data;
  },

  // Password Recovery
  forgotPassword: async (email) => {
    const response = await api.post('/api/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async ({ token, new_password, confirm_password }) => {
    const response = await api.post('/api/auth/reset-password', {
      token,
      new_password,
      confirm_password,
    });
    return response.data;
  },

  // Refresh Token Rotation
  refreshToken: async (token) => {
    const response = await api.post('/api/auth/refresh', { refresh_token: token });
    return response.data;
  },

  // Recruiter Company Details
  getMyCompany: async () => {
    const response = await api.get('/api/companies/my-company');
    return response.data;
  },

  // Session & User Info
  logout: async () => {
    try {
      const refresh = localStorage.getItem('careerone_refresh_token');
      await api.post('/api/auth/logout', { refresh_token: refresh });
    } catch (e) {
      // Ignore network errors on logout
    } finally {
      localStorage.removeItem('careerone_token');
      localStorage.removeItem('careerone_refresh_token');
      localStorage.removeItem('careerone_user');
    }
  },

  getMe: async () => {
    const response = await api.get('/api/auth/me');
    return response.data;
  },

  // Universal Fallbacks
  register: async (userData) => {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/api/auth/login', credentials);
    return response.data;
  },
};

export default authService;
