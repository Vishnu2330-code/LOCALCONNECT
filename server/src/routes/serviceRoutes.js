import express from 'express';
import {
  getCategories,
  getServices,
  getServiceById,
  createService,
} from '../controllers/serviceController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/categories', getCategories);
router.get('/services/categories', getCategories);
router.get('/services', getServices);
router.get('/services/:id', getServiceById);
router.post('/services', authenticate, requireRole('provider'), createService);

export default router;
