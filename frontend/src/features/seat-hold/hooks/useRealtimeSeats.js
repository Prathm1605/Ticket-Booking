import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSocketConnection } from './useSocketConnection';
import { SOCKET_EVENTS } from '../../../shared/socket/socket-events';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

export const useRealtimeSeats = (showId) => {
  const queryClient = useQueryClient();
  const { isConnected, socket } = useSocketConnection(showId);

  useEffect(() => {
    if (!socket || !showId) return;

    // Helper to selectively update cached seat map
    const updateSeatStatus = (seatIds, newStatus) => {
      queryClient.setQueryData(QUERY_KEYS.DISCOVERY.SHOW_SEATS(showId), (oldData) => {
        if (!oldData || !oldData.data || !oldData.data.seats) return oldData;
        
        // Deep copy of seats array? Actually we can just map it for immutability
        const newSeats = oldData.data.seats.map(seat => {
          if (seatIds.includes(seat.id)) {
            return { ...seat, status: newStatus };
          }
          return seat;
        });

        return {
          ...oldData,
          data: {
            ...oldData.data,
            seats: newSeats
          }
        };
      });
    };

    const handleSeatsHeld = ({ seatIds }) => updateSeatStatus(seatIds, 'HELD');
    const handleSeatsReleased = ({ seatIds }) => updateSeatStatus(seatIds, 'AVAILABLE');
    const handleSeatsBooked = ({ seatIds }) => updateSeatStatus(seatIds, 'BOOKED');

    // On reconnect, we might have missed events, so refetch the full layout.
    const handleReconnect = () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DISCOVERY.SHOW_SEATS(showId) });
    };

    socket.on(SOCKET_EVENTS.SEAT_HELD, handleSeatsHeld);
    socket.on(SOCKET_EVENTS.SEAT_RELEASED, handleSeatsReleased);
    socket.on(SOCKET_EVENTS.SEAT_BOOKED, handleSeatsBooked);
    socket.on(SOCKET_EVENTS.CONNECT, handleReconnect); // Only triggers on reconnects actually if already mounted

    return () => {
      socket.off(SOCKET_EVENTS.SEAT_HELD, handleSeatsHeld);
      socket.off(SOCKET_EVENTS.SEAT_RELEASED, handleSeatsReleased);
      socket.off(SOCKET_EVENTS.SEAT_BOOKED, handleSeatsBooked);
      socket.off(SOCKET_EVENTS.CONNECT, handleReconnect);
    };
  }, [socket, showId, queryClient]);

  return { isConnected };
};
