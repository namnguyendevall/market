import axios from 'axios';

const API_BASE_URL = 'https://vltk-gg2lfmsfu-nguyen-nams-projects-3306de92.vercel.app/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Automatically add Authorization header if token exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
