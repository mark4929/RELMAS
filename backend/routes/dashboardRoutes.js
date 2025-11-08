import express from 'express';
import { adminDashboard, clientDashboard, moverDashboard } from '../controllers/dashboardController.js';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/admin', authenticate, authorizeRoles('admin'), adminDashboard);
router.get('/mover', authenticate, authorizeRoles('mover'), moverDashboard);
router.get('/client', authenticate, authorizeRoles('client'), clientDashboard);

export default router;
