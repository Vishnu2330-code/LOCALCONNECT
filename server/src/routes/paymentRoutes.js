import express from 'express';
import { createOrder, verifyPayment, getReceipt } from '../controllers/paymentController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/create-order', authenticate, createOrder);
router.post('/verify', authenticate, verifyPayment);
router.get('/:id/receipt', authenticate, getReceipt);

export default router;
