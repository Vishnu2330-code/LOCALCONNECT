import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import routes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import config from './config/env.js';

export const createApp = (io = null) => {
  const app = express();

  // Attach io to requests
  if (io) {
    app.use((req, res, next) => {
      req.io = io;
      next();
    });
  }

  // Security Headers
  app.use(
    helmet({
      contentSecurityPolicy: false, // Allows flexible local dev & embeds
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  // CORS Configuration
  app.use(
    cors({
      origin: [
        config.webOrigin,
        config.adminOrigin,
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:3000',
        'http://localhost:8081',
      ],
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  // Rate Limiter
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // generous for dev & real-time apps
    message: { success: false, message: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use('/api/', limiter);

  // Body Parsing
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Request Logger
  if (config.nodeEnv !== 'test') {
    app.use(morgan('dev'));
  }

  // Health check
  app.get('/health', (req, res) => {
    res.json({
      status: 'healthy',
      app: 'LOCALCONNECT API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  // Swagger Documentation Stub / Spec
  app.get('/api/docs', (req, res) => {
    res.json({
      openapi: '3.0.0',
      info: {
        title: 'LOCALCONNECT REST API',
        version: '1.0.0',
        description: 'Complete API documentation for LOCALCONNECT Hyperlocal Service Marketplace',
      },
      servers: [{ url: '/api/v1' }],
    });
  });

  // API Version 1
  app.use('/api/v1', routes);

  // Central Error Handler
  app.use(errorHandler);

  return app;
};

export default createApp;
