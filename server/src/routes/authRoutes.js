import express from 'express';
import {
  registerCustomer,
  registerProvider,
  login,
  adminLogin,
  refresh,
  logout,
  getMe,
} from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  customerRegisterSchema,
  providerRegisterSchema,
  loginSchema,
} from '@localconnect/shared';

const router = express.Router();

router.post('/register/customer', validate(customerRegisterSchema), registerCustomer);
router.post('/register/provider', validate(providerRegisterSchema), registerProvider);
router.post('/login', validate(loginSchema), login);
router.post('/admin/login', adminLogin);
router.post('/refresh', refresh);
router.post('/logout', authenticate, logout);

export default router;
