import express from 'express';
import {
  placeBooking,
  clientBookings,
  moverBookings,
  changeStatus
} from '../controllers/bookingController.js';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, authorizeRoles('client'), placeBooking);
router.get('/my', authenticate, authorizeRoles('client'), clientBookings);
router.get('/assigned', authenticate, authorizeRoles('mover'), moverBookings);
router.put('/:id/status', authenticate, authorizeRoles('mover', 'admin'), changeStatus);

export default router;
