import pool from '../config/dbConfig.js';

export const createService = async (data) => {
  const { title, description, price, category, provider_id } = data;
  const res = await pool.query(
    `INSERT INTO services (title, description, price, category, provider_id)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [title, description, price, category, provider_id]
  );
  return res.rows[0];
};

export const getAllServices = async () => {
  const res = await pool.query(`SELECT * FROM services ORDER BY created_at DESC`);
  return res.rows;
};

export const getServiceById = async (id) => {
  const res = await pool.query(`SELECT * FROM services WHERE id = $1`, [id]);
  return res.rows[0];
};

export const updateService = async (id, data) => {
  const { title, description, price, category } = data;
  const res = await pool.query(
    `UPDATE services SET title = $1, description = $2, price = $3, category = $4 WHERE id = $5 RETURNING *`,
    [title, description, price, category, id]
  );
  return res.rows[0];
};

export const deleteService = async (id) => {
  const res = await pool.query(`DELETE FROM services WHERE id = $1 RETURNING *`, [id]);
  return res.rows[0];
};
