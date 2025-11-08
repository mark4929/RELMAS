import pool from '../config/dbConfig.js';

export const addReview = async ({ service_id, client_id, rating, comment }) => {
  const res = await pool.query(
    `INSERT INTO reviews (service_id, client_id, rating, comment)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [service_id, client_id, rating, comment]
  );
  return res.rows[0];
};

export const getReviewsByService = async (service_id) => {
  const res = await pool.query(
    `SELECT r.*, u.name AS client_name FROM reviews r
     JOIN users u ON r.client_id = u.id
     WHERE r.service_id = $1 ORDER BY created_at DESC`,
    [service_id]
  );
  return res.rows;
};

export const getAverageRating = async (service_id) => {
  const res = await pool.query(
    `SELECT ROUND(AVG(rating), 1) AS average FROM reviews WHERE service_id = $1`,
    [service_id]
  );
  return res.rows[0]?.average || 0;
};
