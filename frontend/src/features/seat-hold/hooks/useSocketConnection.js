import { useEffect, useState } from 'react';
import { socket } from '../../../shared/socket/socket';
import { SOCKET_EVENTS } from '../../../shared/socket/socket-events';

export const useSocketConnection = (showId) => {
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    // We explicitly manage connection lifecycle here for this feature
    if (!socket.connected) {
      socket.connect();
    }

    const onConnect = () => {
      setIsConnected(true);
      if (showId) {
        socket.emit(SOCKET_EVENTS.JOIN_SHOW, showId);
      }
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    // If already connected, manually join
    if (socket.connected && showId) {
      socket.emit(SOCKET_EVENTS.JOIN_SHOW, showId);
    }

    socket.on(SOCKET_EVENTS.CONNECT, onConnect);
    socket.on(SOCKET_EVENTS.DISCONNECT, onDisconnect);

    return () => {
      socket.off(SOCKET_EVENTS.CONNECT, onConnect);
      socket.off(SOCKET_EVENTS.DISCONNECT, onDisconnect);
      if (showId) {
        socket.emit(SOCKET_EVENTS.LEAVE_SHOW, showId);
      }
    };
  }, [showId]);

  return { isConnected, socket };
};
