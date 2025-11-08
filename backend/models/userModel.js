import pool from '../config/dbConfig.js';

export const createUser = async (name, email, passwordHash, role) => {
  const res = await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, passwordHash, role]
  );
  return res.rows[0];
};

export const findUserByEmail = async (email) => {
  const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return res.rows[0];
};

export const findUserById = async (id) => {
  const res = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1', [id]);
  return res.rows[0];
};
