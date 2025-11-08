import bcrypt from 'bcryptjs';
import { findUserByEmail, createUser } from '../models/userModel.js';
import { generateAccessToken, generateRefreshToken } from '../utils/tokenUtils.js';

export const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const existingUser = await findUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const newUser = await createUser(name, email, hash, role);
    res.status(201).json({ message: 'User registered', user: { id: newUser.id, email: newUser.email } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: 'Invalid credentials' });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    res.json({ accessToken, refreshToken, user: { id: user.id, role: user.role, name: user.name } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
