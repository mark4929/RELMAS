import pool from '../config/dbConfig.js';

export const createBooking = async (data) => {
  const { client_id, service_id, address, contact_number } = data;
  const res = await pool.query(
    `INSERT INTO bookings (client_id, service_id, address, contact_number)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [client_id, service_id, address, contact_number]
  );
  return res.rows[0];
};

export const getBookingsByClient = async (client_id) => {
  const res = await pool.query(
    `SELECT b.*, s.title AS service_title
     FROM bookings b JOIN services s ON b.service_id = s.id
     WHERE b.client_id = $1 ORDER BY b.booking_date DESC`,
    [client_id]
  );
  return res.rows;
};

export const getBookingsForMover = async (provider_id) => {
  const res = await pool.query(
    `SELECT b.*, u.name AS client_name, s.title AS service_title
     FROM bookings b
     JOIN services s ON b.service_id = s.id
     JOIN users u ON b.client_id = u.id
     WHERE s.provider_id = $1 ORDER BY b.booking_date DESC`,
    [provider_id]
  );
  return res.rows;
};

export const updateBookingStatus = async (id, status) => {
  const res = await pool.query(`UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *`, [status, id]);
  return res.rows[0];
};
