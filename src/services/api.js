// ...existing code...
import axios from 'axios';

const API_BASE = process.env.NODE_ENV === 'production'
  ? '/api'
  : 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_BASE });
console.log('Conectando a API en:', API_BASE);

api.interceptors.request.use(
    (config) => {
        config.headers = config.headers || {};
        const token = localStorage.getItem('magicStaxx-token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export async function testConnection() {
  const res = await api.get('/test');
  return res.data;
}

export async function getGames() {
  const res = await api.get('/games');
  return res.data;
}

export default api;
// ...existing code...