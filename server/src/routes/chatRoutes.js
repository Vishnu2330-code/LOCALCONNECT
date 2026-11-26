import express from 'express';
import {
  getConversations,
  getConversationMessages,
  sendMessage,
} from '../controllers/chatController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/conversations', authenticate, getConversations);
router.get('/conversations/:id/messages', authenticate, getConversationMessages);
router.post('/conversations/:id/messages', authenticate, sendMessage);

export default router;
