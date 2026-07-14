import { getIO } from '../../socket/socket.js';
import logger from '../../config/logger.config.js';

/**
 * Generic helper to securely emit standardized payloads to a specific Show room.
 * Strict Architectural Boundary: io.emit() is FORBIDDEN. Always use io.to(room).emit()
 * 
 * @param {string} showId - The UUID of the show
 * @param {string} status - HELD | BOOKED | AVAILABLE
 * @param {string[]} seatIds - Array of ShowSeat UUIDs
 */
const emitToShow = (showId, status, seatIds) => {
  try {
    const io = getIO();
    const roomName = `show:${showId}`;
    const payload = {
      type: 'SEAT_UPDATE',
      showId,
      seatIds,
      status,
      timestamp: new Date().toISOString()
    };

    io.to(roomName).emit('SEAT_UPDATE', payload);

    const connectedClients = io.sockets.adapter.rooms.get(roomName)?.size || 0;
    
    logger.info(`SEAT_${status}_BROADCAST`, {
      room: roomName,
      showId,
      status,
      seatCount: seatIds.length,
      connectedClients
    });
  } catch (error) {
    // We catch and swallow socket emission errors so they never interrupt business logic.
    logger.error(`Failed to broadcast SEAT_${status}`, { showId, error: error.message });
  }
};

export const emitSeatHeld = (showId, seatIds) => {
  emitToShow(showId, 'HELD', seatIds);
};

export const emitSeatReleased = (showId, seatIds) => {
  emitToShow(showId, 'AVAILABLE', seatIds);
};

export const emitSeatBooked = (showId, seatIds) => {
  emitToShow(showId, 'BOOKED', seatIds);
};

export const emitSeatAvailable = (showId, seatIds) => {
  emitToShow(showId, 'AVAILABLE', seatIds);
};
