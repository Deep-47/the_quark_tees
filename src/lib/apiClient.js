import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000
});

// Future backend integration hooks:
// apiClient.interceptors.request.use((config) => {
//   // Attach auth tokens or custom headers here.
//   return config;
// });

// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Centralized error handling / logging goes here.
//     return Promise.reject(error);
//   }
// );

export default apiClient;

