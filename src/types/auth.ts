 
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface UserProfile {
  id: number;
  user_id: number;
  slug: string;
   is_public: boolean;
  is_default: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: number; 
  profiles: UserProfile[];
  created_at: string;
}

export interface LoginResponse {
  status: boolean;
  message: string;
  data: {
    access_token: string;
    token_type: string;
    user: User;
  };
}

 
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

 export interface AuthResponse {
  status: boolean;
  message: string;
  data: {
    access_token: string;
    token_type: string;
    user: {
      id: number;
      name: string;
      email: string;
      role: number | null;
      profiles: any[];
      created_at: string;
    };
  };
}