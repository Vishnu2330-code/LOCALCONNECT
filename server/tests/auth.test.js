import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import config from '../src/config/env.js';

describe('Authentication & Access Control Endpoints', () => {
  let app;

  beforeAll(async () => {
    await mongoose.connect(config.mongodbUri);
    app = createApp();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  it('GET /health returns healthy status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  it('POST /api/v1/auth/login validates credentials and returns JWT', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'karthik@example.com',
        password: 'CustomerPass123!',
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.tokens).toBeDefined();
    expect(res.body.data.tokens.accessToken).toBeDefined();
    expect(res.body.data.user.role).toBe('customer');
  });

  it('POST /api/v1/auth/login rejects invalid passwords', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'karthik@example.com',
        password: 'WrongPassword999',
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/v1/auth/admin/login enforces admin role', async () => {
    // Attempt login with customer credentials on admin route
    const res = await request(app)
      .post('/api/v1/auth/admin/login')
      .send({
        email: 'karthik@example.com',
        password: 'CustomerPass123!',
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/v1/auth/admin/login succeeds with administrator credentials', async () => {
    const res = await request(app)
      .post('/api/v1/auth/admin/login')
      .send({
        email: config.adminEmail,
        password: config.adminPassword,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.role).toBe('admin');
  });
});
