import pool from '../config/dbConfig.js';

export const getAdminStats = async () => {
  const [users, services, bookings] = await Promise.all([
    pool.query('SELECT COUNT(*) FROM users'),
    pool.query('SELECT COUNT(*) FROM services'),
    pool.query('SELECT COUNT(*) FROM bookings'),
  ]);
  return {
    total_users: Number(users.rows[0].count),
    total_services: Number(services.rows[0].count),
    total_bookings: Number(bookings.rows[0].count),
  };
};

export const getMoverStats = async (moverId) => {
  const services = await pool.query('SELECT COUNT(*) FROM services WHERE provider_id = $1', [moverId]);
  const bookings = await pool.query(`
    SELECT COUNT(*) FROM bookings 
    WHERE service_id IN (SELECT id FROM services WHERE provider_id = $1)`, [moverId]);
  return {
    total_services: Number(services.rows[0].count),
    assigned_bookings: Number(bookings.rows[0].count),
  };
};

export const getClientStats = async (clientId) => {
  const res = await pool.query('SELECT COUNT(*) FROM bookings WHERE client_id = $1', [clientId]);
  return {
    total_bookings: Number(res.rows[0].count),
  };
};
