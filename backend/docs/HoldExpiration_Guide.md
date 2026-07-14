# Hold Expiration Engine (BullMQ + Redis)

## Architecture Overview
This module automates the expiration of temporarily held seats. It utilizes **BullMQ** to schedule delayed jobs precisely when a seat hold is supposed to expire.

If a customer completes a booking *before* the expiration time, the scheduled BullMQ job is instantly cancelled. If the timer runs out, the worker safely checks if the hold is still valid, removes it from Redis, and broadcasts a WebSocket event to update the UI for all connected clients.

## Configuration
The engine is completely configurable via `.env`:
- `HOLD_TTL_SECONDS`: Sets the duration (in seconds) that a seat is held (e.g., 600 for 10 minutes).
- `BULLMQ_ATTEMPTS`: How many times the worker should retry if a transient network failure occurs.
- `BULLMQ_BACKOFF_MS`: The exponential backoff base delay in milliseconds.

## Key Features
1. **Idempotency**: The worker is designed to silently succeed if the hold is already removed, preventing errors when concurrent actions happen.
2. **Race Condition Prevention**: Before releasing any hold, the worker queries Postgres. If the seat somehow transitioned to `BOOKED`, the release is aborted to prevent a double-booking scenario.
3. **Unique Job IDs**: BullMQ jobs are tracked using the deterministic ID `hold:{showId}:{userId}`, ensuring we never stack duplicate expiration jobs.
4. **Hold Extension**: If a user attempts to "Hold" seats they already hold, the engine intelligently extends the Redis TTL and replaces the existing BullMQ delayed job with a fresh one.

## Testing Locally
There are no REST API endpoints for this internal worker. To test it:
1. Open the UI (or Postman) and trigger `POST /api/v1/booking/hold`.
2. Do not proceed to booking.
3. Wait the duration specified in `HOLD_TTL_SECONDS` (or set it temporarily to 30 for quick testing).
4. Watch the backend console logs. You will see `[HOLD_JOB_CREATED]` followed 30 seconds later by `[HOLD_EXPIRED]`.
5. If you have a WebSocket client connected to the Show's room, you will instantly receive the `SEAT_RELEASED` broadcast.
