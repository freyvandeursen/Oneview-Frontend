import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// Et eksempel paa hvordan vi kan bruge interceptors!
//
// api.interceptors.request.use(
//   config => {
//     // e.g., attach auth token if available
//     const token = localStorage.getItem('token');
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   error => Promise.reject(error)
// );
//
// api.interceptors.response.use(
//   response => response,
//   error => {
//     // Global error handling
//     console.error('API Error:', error);
//     return Promise.reject(error);
//   }
// );

export default api;
