import { Server } from 'socket.io';
import logger from '../config/logger.config.js';
import { verifyAccessToken } from '../utils/jwt.util.js';

let io;

export const initializeSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL || '*',
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  // Handshake Authentication Middleware
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1];
    
    if (token) {
      try {
        const decoded = verifyAccessToken(token);
        socket.user = decoded;
      } catch (error) {
        // If token is provided but invalid, we don't strictly reject because the seat map is public.
        // We log it and fallback to guest.
        logger.warn('Socket.IO Invalid JWT provided', { socketId: socket.id, error: error.message });
      }
    }
    
    next();
  });

  io.on('connection', (socket) => {
    const isGuest = !socket.user;
    logger.info('SOCKET_CONNECTED', { 
      socketId: socket.id, 
      userId: socket.user?.userId || 'GUEST',
      isGuest 
    });

    // Handle joining a show room
    socket.on('join_show', (payload) => {
      const showId = payload?.showId;
      if (!showId) {
        return socket.emit('error', { message: 'showId is required to join a room' });
      }

      const roomName = `show:${showId}`;
      socket.join(roomName);
      
      const clients = io.sockets.adapter.rooms.get(roomName)?.size || 1;
      logger.info('ROOM_JOINED', { 
        socketId: socket.id, 
        userId: socket.user?.userId || 'GUEST',
        room: roomName,
        showId,
        connectedClients: clients
      });
    });

    // Handle leaving a show room
    socket.on('leave_show', (payload) => {
      const showId = payload?.showId;
      if (showId) {
        const roomName = `show:${showId}`;
        socket.leave(roomName);
        
        const clients = io.sockets.adapter.rooms.get(roomName)?.size || 0;
        logger.info('ROOM_LEFT', { 
          socketId: socket.id, 
          userId: socket.user?.userId || 'GUEST',
          room: roomName,
          showId,
          connectedClients: clients
        });
      }
    });

    // Automatic cleanup is handled internally by Socket.IO on disconnect.
    socket.on('disconnect', () => {
      logger.info('SOCKET_DISCONNECTED', { 
        socketId: socket.id,
        userId: socket.user?.userId || 'GUEST'
      });
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};
