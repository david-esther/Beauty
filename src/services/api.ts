import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    'http://localhost:3001/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 401 on /auth/me is expected when user is not logged in.
    // Redirection is handled in app/layout.tsx.
    return Promise.reject(error);
  }
);

export default api;
