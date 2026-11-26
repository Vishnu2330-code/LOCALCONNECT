import express from 'express';
import {
  getProviders,
  getNearbyProviders,
  getProviderById,
  getAvailability,
  getProviderDashboard,
  submitVerification,
} from '../controllers/providerController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Specific routes first before dynamic :id
router.get('/nearby', getNearbyProviders);
router.get('/dashboard', authenticate, requireRole('provider'), getProviderDashboard);
router.get('/earnings', authenticate, requireRole('provider'), getProviderDashboard);
router.post('/me/verification', authenticate, requireRole('provider'), submitVerification);

router.get('/', getProviders);
router.get('/:id', getProviderById);
router.get('/:id/availability', getAvailability);

export default router;
