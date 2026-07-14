# Waitlist Management Engine (Module 25)

## Architecture Overview
The Waitlist Management Engine allows customers to express interest in seat categories that are currently fully booked or held. It serves strictly as an informational notification bridge—it does **not** reserve or lock seats on behalf of the customer.

## Category-Level Waitlisting
Waitlists are bound to a specific `seatCategoryId` (e.g., "VIP", "Balcony") rather than a specific physical `seatId` (e.g., "Row A, Seat 1"). This aligns with standard ticketing paradigms, where customers want "any available ticket in VIP" instead of a hyper-specific chair.

## Event Processing (Idempotency)
Waitlists are fulfilled asynchronously via **BullMQ**:
- **Trigger**: When a customer cancels a booking, or when a temporary Seat Hold expires natively, the backend pushes a `check-waitlist` job to the `waitlist-notifications` queue.
- **Verification**: The `waitlist.worker.js` queries Postgres. If the category actually has `AVAILABLE` seats, it proceeds.
- **Idempotency**: The engine strictly queries for customers in the `WAITING` state, orders them by oldest first (FIFO), and atomically upgrades their status to `WAITLIST_OFFER`.
- **Delivery**: It then dispatches an asynchronous command to the Notification Framework to send the user an SMS or Email.

## Integration Hooks
The engine currently plugs into:
- **Module 19 (Seat Holds)**: Customers cannot waitlist if they already possess an active lock in that category.
- **Module 22 (Booking Cancellations)**: Instantly wakes up the waitlist worker when bookings are aborted.
- **Module 24 (Hold Expirations)**: Instantly wakes up the waitlist worker when holds timeout.

## Future Upgrades
- **Offer Expiration**: Implementing a TTL on `WAITLIST_OFFER`, downgrading them back to `WAITING` if they do not book within 15 minutes.
- **Batch Processing**: Configuring the FIFO selector to pull exactly the amount of available seats (e.g., if 4 seats open, notify the top 4 users).
- **Auto-Reservation**: Converting the engine into a hard-locking system where it executes `holdSeats` on behalf of the user prior to notifying them.
