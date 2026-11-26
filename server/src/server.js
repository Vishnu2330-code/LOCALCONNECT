import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import connectDB from './config/db.js';
import config from './config/env.js';
import { createApp } from './app.js';
import { setupSocketHandlers } from './sockets/socketHandler.js';

const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  const server = http.createServer();

  const io = new SocketIOServer(server, {
    cors: {
      origin: [
        config.webOrigin,
        config.adminOrigin,
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:3000',
        'http://localhost:8081',
      ],
      credentials: true,
    },
  });

  setupSocketHandlers(io);

  const app = createApp(io);
  server.on('request', app);

  server.listen(config.port, () => {
    console.log(`[LOCALCONNECT API] Server listening on port ${config.port} (${config.nodeEnv})`);
    console.log(`[LOCALCONNECT API] Swagger docs: http://localhost:${config.port}/api/docs`);
  });

  return server;
};

// Start when executed directly
if (process.env.NODE_ENV !== 'test') {
  startServer().catch((err) => {
    console.error('Fatal server startup error:', err);
    process.exit(1);
  });
}

export default startServer;
