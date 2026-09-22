import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem('restaurant_user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    return null;
  }
};

const getErrorMessage = (error) => {
  const status = error?.response?.status;
  const responseData = error?.response?.data;

  if (typeof responseData === 'string' && responseData.trim()) {
    return responseData;
  }

  if (responseData?.message) {
    return responseData.message;
  }

  if (responseData?.error) {
    return responseData.error;
  }

  const defaultMessages = {
    400: 'The request could not be processed. Please check your input.',
    401: 'Your session is no longer valid. Please log in again.',
    403: 'You are not allowed to perform this action.',
    404: 'The requested record was not found.',
    409: 'This action conflicts with the current state.',
    500: 'A server error occurred. Please try again later.',
    503: 'The service is currently unavailable. Please try again shortly.',
  };

  return defaultMessages[status] || 'Something went wrong. Please try again.';
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('restaurant_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const user = getStoredUser();
  const requestUrl = (config.url || '').toLowerCase();

  if (user && requestUrl.includes('/api/orders')) {
    config.headers['X-User-Id'] = user.userId ?? user.id;
    config.headers['X-User-Role'] = user.role;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message = getErrorMessage(error);

    if (status === 401) {
      localStorage.removeItem('restaurant_token');
      localStorage.removeItem('restaurant_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    if (typeof window !== 'undefined') {
      window.alert(message);
    }

    return Promise.reject(error);
  },
);

export { getErrorMessage };
export default api;
