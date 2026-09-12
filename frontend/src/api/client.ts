import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor placeholder for Phase 2 JWT Token injection
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('scms_access_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getHealthStatus = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};
