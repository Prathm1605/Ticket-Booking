import { io } from 'socket.io-client';
import { config } from '../config/env';

// Create a singleton instance of the socket connection
// autoConnect is true by default, but we might want to defer connection until needed.
export const socket = io(config.apiUrl, {
  autoConnect: false, // We'll manually connect when the SeatMap mounts
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
});
