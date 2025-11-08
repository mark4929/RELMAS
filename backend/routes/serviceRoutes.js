import express from 'express';
import {
  addService,
  getServices,
  getSingleService,
  updateServiceById,
  deleteServiceById
} from '../controllers/serviceController.js';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getServices); // Public
router.get('/:id', getSingleService); // Public

// Protected routes for mover/admin
router.post('/', authenticate, authorizeRoles('mover', 'admin'), addService);
router.put('/:id', authenticate, authorizeRoles('mover', 'admin'), updateServiceById);
router.delete('/:id', authenticate, authorizeRoles('mover', 'admin'), deleteServiceById);

export default router;
