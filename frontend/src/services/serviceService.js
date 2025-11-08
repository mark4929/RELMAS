import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

const getToken = () => localStorage.getItem('token');

export const fetchServices = () => API.get('/services');
export const fetchServiceById = (id) => API.get(`/services/${id}`);
export const createService = (data) =>
  API.post('/services', data, { headers: { Authorization: `Bearer ${getToken()}` } });
export const updateService = (id, data) =>
  API.put(`/services/${id}`, data, { headers: { Authorization: `Bearer ${getToken()}` } });
export const deleteService = (id) =>
  API.delete(`/services/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } });
