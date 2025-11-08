import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });
const token = () => localStorage.getItem('token');

export const createBooking = (data) =>
  API.post('/bookings', data, { headers: { Authorization: `Bearer ${token()}` } });

export const getClientBookings = () =>
  API.get('/bookings/my', { headers: { Authorization: `Bearer ${token()}` } });

export const getMoverBookings = () =>
  API.get('/bookings/assigned', { headers: { Authorization: `Bearer ${token()}` } });

export const updateBookingStatus = (id, status) =>
  API.put(`/bookings/${id}/status`, { status }, { headers: { Authorization: `Bearer ${token()}` } });
