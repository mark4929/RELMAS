import express from 'express';
import { submitReview, fetchServiceReviews } from '../controllers/reviewController.js';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, authorizeRoles('client'), submitReview);
router.get('/:id', fetchServiceReviews); // Public

export default router;
