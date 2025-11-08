import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });
const token = () => localStorage.getItem('token');

export const fetchAdminStats = () => API.get('/dashboard/admin', { headers: { Authorization: `Bearer ${token()}` } });
export const fetchMoverStats = () => API.get('/dashboard/mover', { headers: { Authorization: `Bearer ${token()}` } });
export const fetchClientStats = () => API.get('/dashboard/client', { headers: { Authorization: `Bearer ${token()}` } });
