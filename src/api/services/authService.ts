
import { Request } from '../Request';
import type { LoginRequest, RegisterRequest, AuthResponse, LoginResponse, RegisterResponse } from '../types';
import { API_ENDPOINTS } from '../config';

const api = new Request();

export const authService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(API_ENDPOINTS.auth.login, credentials);
    return response;
  },

  register: async (userData: RegisterRequest): Promise<RegisterResponse> => {
    const response = await api.post<RegisterResponse>(API_ENDPOINTS.auth.register, userData);
    return response;
  },

  logout: async (): Promise<void> => {
    await api.post(API_ENDPOINTS.auth.logout, {});
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.auth.refresh, {});
    return response;
  }
};
