# System Design: Seat Booking & Concurrency

This document outlines the core technical mechanisms powering the high-demand event ticketing platform.

## 1. Concurrency Prevention & Seat Hold Mechanism
When a highly anticipated event opens for booking, thousands of users may attempt to select the same seat simultaneously. The platform relies on a dual-layer strategy using **Redis** for distributed locking and **PostgreSQL** for strict transactional integrity.

**Hold Flow:**
1. **Selection:** A customer selects seats on the frontend.
2. **PostgreSQL Validation:** The system queries the `ShowSeat` table in PostgreSQL to ensure the status is `AVAILABLE` and not `BOOKED` or `BLOCKED`.
3. **Atomic Redis Lock:** The system performs an atomic hold operation in Redis using SET commands with TTL for each seat key (e.g., `seat_hold:{showId}:{seatId}`). If the key already exists and doesn't belong to the requesting user, the transaction aborts, preventing race conditions natively in-memory before touching disk.
4. **Hold Payload:** A payload containing `userId`, `showId`, `seatId`, and `expiresAt` is stored. The hold acts as a temporary reservation while the user checks out.

## 2. Seat Hold TTL and Auto-Release Mechanism
Held seats are temporarily removed from available inventory. If the customer abandons the checkout process, the hold must be automatically released to allow other customers to book. 

**TTL Enforcement Strategy:**
- **Redis Keys Expiry:** The Redis lock inherently expires after the TTL (e.g., 10 minutes).
- **BullMQ Delayed Jobs:** When a hold is placed, a job is dispatched to the `hold-expiration-queue` in BullMQ with a delay equal to the TTL.
- **Worker Execution:** Once the delay elapses, the `holdExpirationWorker` picks up the job.
- **Idempotency Check:** The worker verifies if the seats were actually booked in the interim (by checking Postgres for the `BOOKED` status). If they were successfully booked, the worker quietly exits. 
- **Release & Broadcast:** If the hold simply expired, the worker forcibly clears any dangling Redis keys, removes the hold references, and emits a `seatReleased` event via **Socket.io**. This instantly re-renders the seat as available on the frontends of all active customers viewing the venue map.

## 3. Waitlist Auto-Assignment Flow
When an event sells out or specific categories are exhausted, customers can join a waitlist for their preferred seat category. 

**Queueing Mechanism:**
- Waitlists are stored in PostgreSQL with the user's details, the requested `showId`, and the `seatCategoryId`.
- Users cannot join if they already have an active hold or booking for the same category, preventing abuse.

**Triggering Assignment:**
The auto-assignment flow is strictly event-driven. 
1. **Cancellation Trigger:** If a user cancels a confirmed booking, their seats transition back to `AVAILABLE`.
2. **Hold Expiry Trigger:** If a hold naturally expires without conversion, the seats transition back to `AVAILABLE`.
3. **Queue Push:** In both scenarios, an asynchronous job (`check-waitlist`) is pushed to the BullMQ `waitlistQueue`.

## 4. Time-Limited Offer Handling
When the `waitlistWorker` consumes the waitlist check job, it executes the auto-assignment and time-limit logic:

1. **Eligibility Check:** The worker validates that seats are indeed available in the requested category.
2. **FIFO Retrieval:** It retrieves the oldest eligible waitlist entry (First-In, First-Out) with a status of `WAITING`.
3. **Atomic State Transition:** The waitlist entry's status is atomically transitioned to `WAITLIST_OFFER` and a timestamp is recorded in `offeredAt`.
4. **Notification:** The system sends an email/SMS to the customer containing a unique, time-limited secure link to complete the booking.
5. **Expiry Sweeper:** A periodic periodic sweep or delayed job evaluates entries stuck in `WAITLIST_OFFER`. If the configured time limit (e.g., 15 minutes) elapses without the user completing the checkout, their waitlist entry is marked as `EXPIRED`. 
6. **Re-Triggering:** Once expired, the engine immediately re-triggers the waitlist queue to offer the newly surrendered seat to the *next* person in line.
