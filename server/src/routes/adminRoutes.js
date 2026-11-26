import express from 'express';
import {
  getAdminAnalytics,
  getAdminProviders,
  verifyProvider,
  getAdminBookings,
  getAdminAuditLogs,
} from '../controllers/adminController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate, requireRole('admin'));

router.get('/analytics', getAdminAnalytics);
router.get('/providers', getAdminProviders);
router.post('/verifications/:id', verifyProvider);
router.get('/bookings', getAdminBookings);
router.get('/audit-logs', getAdminAuditLogs);

export default router;
