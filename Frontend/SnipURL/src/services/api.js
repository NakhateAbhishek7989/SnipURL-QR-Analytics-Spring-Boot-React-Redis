import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
});

// ==================== URL APIS ====================
export const shortenUrl = (data) => api.post('/urls/shorten', data);

export const getAllUrls = () => api.get('/urls');

export const deleteUrl = (id) => api.delete(`/urls/${id}`);

export const getQrCode = (shortCode, size = 250) =>
  `${API_BASE}/urls/${shortCode}/qr?size=${size}`;

// ==================== ANALYTICS APIS ====================
export const getAnalytics = (shortCode) => api.get(`/analytics/${shortCode}`);

export default api;