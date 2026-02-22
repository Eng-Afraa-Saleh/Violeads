export interface ProfileInputData {
  date_of_birth: string | null;
  gender: number;
  mobile: string | null;
  address: string | null;
  country: string | null;
  city: string | null;
  state: string | null;
  zip_code: string | null;
  timezone: string | null;
  is_public: boolean;
  is_default: boolean;
}

 export interface ProfileResponse {
  status: boolean;
  message: string;
  data?: any;  
  errors?: any;
}