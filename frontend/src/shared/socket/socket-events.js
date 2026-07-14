/**
 * Centralized Socket.IO Event Constants
 */
export const SOCKET_EVENTS = {
  // Connection Events
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  CONNECT_ERROR: 'connect_error',

  // Room Events
  JOIN_SHOW: 'join_show',
  LEAVE_SHOW: 'leave_show',

  // Seat Status Events (from Server)
  SEAT_HELD: 'seat_held',
  SEAT_RELEASED: 'seat_released',
  SEAT_BOOKED: 'seat_booked',
  SEAT_AVAILABLE: 'seat_available',
  
  // Seat Status Updates (Batched or Full Layout updates if needed)
  SEATS_UPDATED: 'seats_updated',
};
