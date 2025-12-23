
import { Request } from '../Request';
import type { ProfileResponse } from '../types';
import { API_ENDPOINTS } from '../config';

const api = new Request();

export const profileService = {
  getProfile: async (): Promise<ProfileResponse> => {
    const response = await api.get<ProfileResponse>(API_ENDPOINTS.auth.profile);
    return response;
  },

  updateProfile: async (profileData: Partial<ProfileResponse['user']>): Promise<ProfileResponse> => {
    const response = await api.post<ProfileResponse>(API_ENDPOINTS.auth.profile, profileData);
    return response;
  }
};
