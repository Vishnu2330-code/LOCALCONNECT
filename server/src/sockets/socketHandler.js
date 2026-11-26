import jwt from 'jsonwebtoken';
import config from '../config/env.js';

export const setupSocketHandlers = (io) => {
  // Socket JWT Authentication middleware
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token) {
      // Allow guest connections for general notifications
      return next();
    }

    try {
      const decoded = jwt.verify(token, config.jwtAccessSecret);
      socket.user = decoded;
      next();
    } catch (err) {
      next(new Error('Authentication failed on socket connection'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.user?.id;
    const role = socket.user?.role;

    if (userId) {
      socket.join(`user:${userId}`);
      if (role === 'provider') {
        socket.join(`provider:${userId}`);
      }
      console.log(`[Socket] User connected: ${userId} (${role})`);
    }

    // Join booking specific room
    socket.on('booking:join', ({ bookingId }) => {
      if (bookingId) {
        socket.join(`booking:${bookingId}`);
      }
    });

    // Join conversation specific room
    socket.on('chat:join', ({ conversationId }) => {
      if (conversationId) {
        socket.join(`conversation:${conversationId}`);
      }
    });

    // Provider real-time location sharing
    socket.on('provider:location-update', ({ bookingId, coordinates }) => {
      if (bookingId && coordinates) {
        io.to(`booking:${bookingId}`).emit('provider:location-updated', {
          bookingId,
          coordinates, // [lng, lat]
          timestamp: new Date(),
        });
      }
    });

    socket.on('disconnect', () => {
      // Clean disconnect
    });
  });
};
