import axios from 'axios';
 
// const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

//  api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token'); 
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

// api/axiosInstance.ts

const api = axios.create({
  baseURL: process.env.NODE_ENV === 'development'
    ? 'http://violeads.local/api'
    : '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  //  withCredentials: true,  
});

// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     console.log('Request Config:', config);  
//     console.log('Token:', token);  
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token && token !== 'undefined' && token !== 'null') {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('Request Config:', config);  
    console.log('Token:', token);  
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
export default api;