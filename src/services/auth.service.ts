  import api from '@/api/axiosInstance';
import { RegisterData, AuthResponse } from '@/types/auth';

export const authService = {
   login: async (credentials: any) => {
    const response = await api.post<AuthResponse>('/account/login', credentials);
    return response.data;
  },

   register: async (userData: RegisterData): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/account/register', userData);
    return response.data;
  },
  logout: async () => {
     const response = await api.post('/account/logout');
    return response.data;
  },
};