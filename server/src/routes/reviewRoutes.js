import express from 'express';
import {
  createReview,
  getProviderReviews,
  respondReview,
} from '../controllers/reviewController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { reviewCreateSchema } from '@localconnect/shared';

const router = express.Router();

router.post('/bookings/:id/review', authenticate, requireRole('customer'), validate(reviewCreateSchema), createReview);
router.get('/providers/:id/reviews', getProviderReviews);
router.post('/reviews/:id/respond', authenticate, requireRole('provider'), respondReview);

export default router;
