# Socket.IO Integration Guide

This guide outlines how frontend clients should connect and interact with the real-time seat availability WebSocket layer.

## Connection Setup

Connect to the Socket.IO server at the same URL as the REST API. 
If the user is authenticated, provide their JWT token to the connection so they are properly identified. If no token is provided, the connection gracefully downgrades to Guest.

```javascript
import { io } from 'socket.io-client';

const token = localStorage.getItem('accessToken');

const socket = io('http://localhost:5000', {
  auth: {
    token: token // Optional: Omit if the user is a guest
  }
});

socket.on('connect', () => {
  console.log('Connected to Seat Map socket:', socket.id);
});
```

## Room Subscriptions

To receive seat updates, you **must** explicitly join the specific show you are viewing. The backend prevents global broadcasts to save bandwidth.

### 1. Joining a Show

When the user opens a specific show's seat map:

```javascript
const showId = 'uuid-of-the-show';
socket.emit('join_show', { showId });
```

### 2. Leaving a Show

When the user navigates away from the seat map (optional, Socket.IO handles this automatically on disconnect, but good for Single Page Apps):

```javascript
socket.emit('leave_show', { showId });
```

## Handling Seat Updates

The server exclusively emits the `SEAT_UPDATE` event. You must listen for this event and update your local UI state accordingly.

### Event Payload Contract

Every `SEAT_UPDATE` event matches this strict contract:

```json
{
  "type": "SEAT_UPDATE",
  "showId": "uuid-of-the-show",
  "seatIds": ["uuid-of-seat-1", "uuid-of-seat-2"],
  "status": "HELD", // Can be "HELD", "BOOKED", or "AVAILABLE"
  "timestamp": "2024-10-15T18:00:00.000Z"
}
```

### Implementation Example

```javascript
socket.on('SEAT_UPDATE', (payload) => {
  // Ignore broadcasts not meant for the current view
  if (payload.showId !== currentShowId) return;

  const { seatIds, status } = payload;
  
  // Example React state update
  setSeatMap(prevMap => {
    const newMap = { ...prevMap };
    seatIds.forEach(id => {
      if (newMap[id]) {
        newMap[id].status = status;
      }
    });
    return newMap;
  });
});
```

## Reconnection Strategy (Critical!)

WebSockets frequently disconnect on mobile devices or unstable networks. When a client reconnects, it might have missed an intermediate `SEAT_UPDATE`. 

**Rule:** You must execute a fresh REST call to `GET /api/v1/shows/:showId/seats` immediately upon reconnection to synchronize state.

```javascript
socket.on('reconnect', async () => {
  console.log('Socket reconnected! Re-joining room and re-syncing seat map...');
  
  // Re-join the room
  socket.emit('join_show', { showId: currentShowId });
  
  // Execute REST call to guarantee consistency
  const latestSeats = await fetchSeats(currentShowId);
  setSeatMap(latestSeats);
});
```
