import express from 'express';
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  createQuotation,
  respondQuotation,
} from '../controllers/bookingController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createBookingSchema,
  bookingStatusUpdateSchema,
  quotationCreateSchema,
} from '@localconnect/shared';

const router = express.Router();

router.post('/', authenticate, requireRole('customer'), validate(createBookingSchema), createBooking);
router.get('/', authenticate, getBookings);
router.get('/:id', authenticate, getBookingById);
router.patch('/:id/status', authenticate, validate(bookingStatusUpdateSchema), updateBookingStatus);

// Quotations
router.post('/:id/quotations', authenticate, requireRole('provider'), validate(quotationCreateSchema), createQuotation);
router.post('/quotations/:id/respond', authenticate, requireRole('customer'), respondQuotation);

export default router;
