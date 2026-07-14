# Testing Strategies

## High-Level Overviews

### Authentication Testing
Ensure you test:
- Missing JWT headers resulting in 401.
- Valid JWT but incorrect role resulting in 403 (e.g., Customer trying to create an Event).
- Login flows executing properly and returning the `accessToken` while setting the `refreshToken` HttpOnly cookie.
- Hitting `/auth/refresh` correctly renewing the access token.

### Booking & Payment Flow Testing
Because booking relies on Redis Holds and Postgres Transactions, the order is critical:
1. Lock seats via `/api/v1/bookings/hold`.
2. Wait 5 minutes to verify the Redis key automatically expires (Seat is released).
3. Lock seats again.
4. Execute `POST /api/v1/bookings`. Verify status is `PENDING`.
5. Execute `POST /api/v1/payments/verify`. Verify status transitions to `BOOKING_CONFIRMED`.
6. Look in your server logs to ensure `[EMAIL MOCK]` logged the QR Ticket dispatch.

### Ticket Validation Testing
1. Copy the `qrToken` from the successful payment payload.
2. Execute `POST /api/v1/tickets/validate` using that token.
3. It should return 200 Success.
4. Execute it **again immediately**.
5. It must return 400 `TICKET_ALREADY_USED`. This validates the duplicate entry prevention system.

### Reporting Validation
Verify metrics on the Organizer dashboard:
1. Book 2 tickets for $10 each.
2. Hit `/api/v1/dashboard/organizer`. Revenue should have increased by 20. Tickets Sold increased by 2.
3. Hit `/api/v1/reports/revenue` ensuring the new row appears with the correct timestamp and amounts.
