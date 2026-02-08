import axios from 'axios';
import { getToken } from './auth';

// Создаем экземпляр axios с базовой конфигурацией
const request = axios.create({
  baseURL: 'http://localhost:3001', // Базовый URL backend
  timeout: 10000, // Таймаут 10 секунд
});

// Request interceptor для добавления токена
request.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor для обработки ошибок
request.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Токен истек или недействителен, можно перенаправить на логин
      console.error('Unauthorized, redirect to login');
      // Например: router.push('/login');
    }
    return Promise.reject(error);
  }
);

export default request;