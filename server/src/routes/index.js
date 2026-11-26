import express from 'express';
import authRoutes from './authRoutes.js';
import providerRoutes from './providerRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import bookingRoutes from './bookingRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import chatRoutes from './chatRoutes.js';
import reviewRoutes from './reviewRoutes.js';
import adminRoutes from './adminRoutes.js';
import { getMe } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.get('/users/me', authenticate, getMe);
router.use('/providers', providerRoutes);
router.use('/', serviceRoutes);
router.use('/bookings', bookingRoutes);
router.use('/payments', paymentRoutes);
router.use('/', chatRoutes);
router.use('/', reviewRoutes);
router.use('/admin', adminRoutes);

export default router;
