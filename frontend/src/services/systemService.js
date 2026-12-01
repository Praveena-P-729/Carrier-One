import api from './api';

export const systemService = {
  getRoot: async () => {
    const response = await api.get('/');
    return response.data;
  },
  getHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};
