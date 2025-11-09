import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5264/api", // replace with your backend port if different
});

// Attach Authorization header from localStorage on each request (fallback)
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
