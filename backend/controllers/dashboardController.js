import { getAdminStats, getClientStats, getMoverStats } from '../models/dashboardModel.js';

export const adminDashboard = async (req, res) => {
  try {
    const stats = await getAdminStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const moverDashboard = async (req, res) => {
  try {
    const stats = await getMoverStats(req.user.id);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const clientDashboard = async (req, res) => {
  try {
    const stats = await getClientStats(req.user.id);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
