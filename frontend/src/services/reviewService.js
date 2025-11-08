import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });
const token = () => localStorage.getItem('token');

export const submitReview = (data) =>
  API.post('/reviews', data, { headers: { Authorization: `Bearer ${token()}` } });

export const fetchReviews = (serviceId) =>
  API.get(`/reviews/${serviceId}`);
