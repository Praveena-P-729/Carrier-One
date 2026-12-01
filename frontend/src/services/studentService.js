import api from './api';

export const studentService = {
  getProfile: async () => {
    const response = await api.get('/api/v1/students/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/api/v1/students/profile', profileData);
    return response.data;
  },
};

export default studentService;
