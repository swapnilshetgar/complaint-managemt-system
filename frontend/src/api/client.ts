import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import type { AuthResponse, LoginPayload, RegisterPayload, User } from '../types/auth';

export const apiClient = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor: inject Bearer token from Zustand
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle 401 and attempt silent refresh
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/auth/login') && !originalRequest.url?.includes('/auth/refresh')) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const currentRefreshToken = useAuthStore.getState().refreshToken;
      if (!currentRefreshToken) {
        useAuthStore.getState().clearAuth();
        isRefreshing = false;
        return Promise.reject(error);
      }

      try {
        const response = await axios.post<AuthResponse>('/api/v1/auth/refresh', {
          refreshToken: currentRefreshToken,
        });

        const newAuthData = response.data;
        useAuthStore.getState().setAuth(newAuthData);

        processQueue(null, newAuthData.accessToken);
        originalRequest.headers.Authorization = `Bearer ${newAuthData.accessToken}`;
        return apiClient(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        useAuthStore.getState().clearAuth();
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// Auth API Methods
export const registerUser = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const res = await apiClient.post<AuthResponse>('/auth/register', payload);
  return res.data;
};

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  const res = await apiClient.post<AuthResponse>('/auth/login', payload);
  return res.data;
};

export const logoutUser = async (): Promise<void> => {
  const refreshToken = useAuthStore.getState().refreshToken;
  try {
    await apiClient.post('/auth/logout', { refreshToken });
  } finally {
    useAuthStore.getState().clearAuth();
  }
};

export const getCurrentUserProfile = async (): Promise<User> => {
  const res = await apiClient.get<User>('/auth/me');
  return res.data;
};

export const testAdminRbac = async (): Promise<{ message: string }> => {
  const res = await apiClient.get<{ message: string }>('/auth/admin-test');
  return res.data;
};

export const getHealthStatus = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};
