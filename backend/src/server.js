import http from 'http';

import 'dotenv/config';
import app from './app.js';

import { initializeSocket } from './socket/socket.js';
import './shared/workers/hold-expiration.worker.js';
import './shared/workers/waitlist.worker.js';

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
initializeSocket(server);

// Start server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
