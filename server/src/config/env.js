import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27018/localconnect',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'localconnect_dev_jwt_access_secret_2026',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'localconnect_dev_jwt_refresh_secret_2026',
  jwtAccessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
  jwtRefreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
  webOrigin: process.env.WEB_ORIGIN || 'http://localhost:5173',
  adminOrigin: process.env.ADMIN_ORIGIN || 'http://localhost:5174',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_LOCALCONNECT2026',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_LOCALCONNECT_TEST_KEY',
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || 'rzp_webhook_secret_2026',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@localconnect.in',
  adminPassword: process.env.ADMIN_PASSWORD || 'Admin@LocalConnect2026!',
};

export default config;
