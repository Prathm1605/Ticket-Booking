# Seat Hold Flow Architecture

## Overview
This document describes the flow of acquiring, holding, expiring, and releasing seats temporarily while a customer prepares for checkout.

## Key Components
1. **Frontend**: React (Context + React Query + Socket.IO)
2. **Backend**: Node.js APIs
3. **Cache**: Redis (Fast storage of temporary holds)
4. **Queue**: BullMQ (Triggering delayed expiration events)
5. **Real-time**: Socket.IO (Broadcasting availability)

## 1. Seat Selection
1. Customer views `SeatMapPage`.
2. Customer selects up to 10 seats locally (`SeatSelectionContext`).
3. Customer clicks **Continue**.

## 2. Hold Request
1. Frontend makes `POST /api/v1/booking/hold` with `showId` and `seatIds`.
2. Backend verifies seats are `AVAILABLE`.
3. Backend locks seats in **Redis** with a 10-minute TTL.
4. Backend schedules a job in **BullMQ** for 10 minutes in the future.
5. Backend broadcasts `SEAT_HELD` to `show:{showId}` via **Socket.IO**.
6. Backend responds with `{ holdId, expiresAt, heldSeats }`.

## 3. Frontend Hold Initialization
1. `HoldContext` receives `holdId` and `expiresAt`.
2. `HoldTimer` begins counting down locally using `timer.utils.js`.
3. Customer is routed to **Checkout**.

## 4. Socket.IO Real-Time Updates
1. Other customers viewing the same `showId` receive the `SEAT_HELD` event.
2. Their local `SeatMap` marks those seats as `HELD` immediately, preventing race conditions.

## 5. Hold Expiration (Unsuccessful Checkout)
1. **BullMQ** job executes after 10 minutes.
2. Backend verifies if the hold was converted to a booking.
3. If not, Backend removes hold from **Redis**.
4. Backend broadcasts `SEAT_RELEASED` to `show:{showId}`.
5. On the holding customer's frontend, the `HoldTimer` reaches 0.
6. The frontend shows a "Hold Expired" dialog and routes back to the Seat Map.

## 6. Checkout & Booking
1. Customer submits payment in Module 11.
2. Backend finalizes booking and deletes the hold from Redis.
3. Backend broadcasts `SEAT_BOOKED` via Socket.IO.
4. Hold is permanently converted to a ticket.
