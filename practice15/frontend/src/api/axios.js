import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Create instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
       console.log('token attached', config.headers['Authorization']);
       
    } 
   
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor 
api.interceptors.response.use(
  (response) => {
    
    console.log(
      `api success ${response.config.method?.toUpperCase()} ${response.config.url}`,
      response.data
    );
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized access');
    }
    return Promise.reject(error);
  }
);


export default api;
