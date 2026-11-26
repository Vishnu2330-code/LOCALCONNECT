import { Conversation, Message } from '../models/Conversation.js';
import { Booking } from '../models/Booking.js';

export const getConversations = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const conversations = await Conversation.find({
      $or: [{ customerId: userId }, { providerId: userId }],
    })
      .populate('customerId', 'fullName avatarUrl phone')
      .populate('providerId', 'fullName avatarUrl phone')
      .populate('bookingId', 'bookingNumber status')
      .sort({ lastMessageAt: -1 })
      .lean();

    res.json({
      success: true,
      data: conversations,
    });
  } catch (error) {
    next(error);
  }
};

export const getConversationMessages = async (req, res, next) => {
  try {
    const { id } = req.params; // conversationId or bookingId
    let conversation = await Conversation.findById(id);
    if (!conversation) {
      conversation = await Conversation.findOne({ bookingId: id });
    }

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    const messages = await Message.find({ conversationId: conversation._id })
      .populate('senderId', 'fullName avatarUrl')
      .sort({ createdAt: 1 })
      .lean();

    res.json({
      success: true,
      data: {
        conversation,
        messages,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const { id } = req.params; // conversationId or bookingId
    const { content, attachments } = req.body;

    let conversation = await Conversation.findById(id);
    if (!conversation) {
      conversation = await Conversation.findOne({ bookingId: id });
    }

    // If conversation does not exist yet, find booking and auto-create
    if (!conversation) {
      const booking = await Booking.findById(id);
      if (!booking) {
        return res.status(404).json({ success: false, message: 'Conversation or booking not found' });
      }
      conversation = await Conversation.create({
        bookingId: booking._id,
        customerId: booking.customerId,
        providerId: booking.providerId,
      });
    }

    const message = await Message.create({
      conversationId: conversation._id,
      senderId: req.user._id,
      senderRole: req.user.role === 'provider' ? 'provider' : 'customer',
      content,
      attachments: attachments || [],
    });

    conversation.lastMessageText = content;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    if (req.io) {
      req.io.to(`conversation:${conversation._id}`).emit('chat:message', message);
    }

    res.status(201).json({
      success: true,
      data: message,
    });
  } catch (error) {
    next(error);
  }
};
