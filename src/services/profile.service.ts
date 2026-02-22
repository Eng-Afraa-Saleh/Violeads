 import api from "@/api/axiosInstance";
import { ProfileInputData, ProfileResponse } from "@/types/profile";

export const profileService = {
   getProfileById: async (id: number | string): Promise<ProfileResponse> => {
    const response = await api.get<ProfileResponse>(`/accounts/profiles/${id}`);
    return response.data;
  },

   updateProfile: async (id: number | string, data: Partial<ProfileInputData>): Promise<ProfileResponse> => {
     const response = await api.post<ProfileResponse>(`/accounts/profiles/${id}`, data);
    return response.data;
  },

   deleteProfile: async (id: number | string): Promise<ProfileResponse> => {
    const response = await api.delete<ProfileResponse>(`/accounts/profiles/${id}`);
    return response.data;
  }
};