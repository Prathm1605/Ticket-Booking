# Checkout & Payment Flow (Module 11)

This document describes the architectural flow of the checkout and payment process, enforcing robust state management, idempotency, and transactional safety.

## 1. Seat Hold to Checkout

1. Customer selects seats and clicks **Continue**.
2. Frontend requests a Hold via `POST /api/v1/booking/hold`.
3. If successful, `HoldContext` initializes the hold and navigates the user to `/checkout`.
4. `CheckoutGuard` protects `/checkout` by validating the `activeHold` in `HoldContext`. If the hold expires, the user is ejected from checkout back to the seat map.

## 2. Review & Booking Creation

1. `CheckoutPage` displays the held seats and `PriceBreakdown`.
2. `CheckoutContext` starts in `CHECKOUT_STATE.REVIEW`.
3. Customer clicks **Confirm Booking**.
4. State shifts to `CREATING_BOOKING`, disabling all actions to prevent duplicate submission.
5. Frontend calls `POST /api/v1/bookings` to upgrade the temporary hold into a pending booking.
6. Server responds with a permanent `bookingId`.
7. `CheckoutContext` stores `bookingId` in `sessionStorage` (for refresh recovery) and shifts to `PAYMENT_PENDING`.
8. User is routed to `/checkout/payment`.

## 3. Mock Payment Processing

1. `PaymentPage` mounts `PaymentProvider`.
2. `PaymentProvider` calls `POST /api/v1/payments/initiate` using the `bookingId`.
3. The provider renders the `MockPayment` gateway UI.
4. User selects Success/Failure to simulate webhook.
5. State shifts to `PAYMENT_PROCESSING`.
6. Frontend calls `POST /api/v1/payments/webhook` simulating the provider resolving the payment.
7. Depending on response, state shifts to `PAYMENT_SUCCESS` or `PAYMENT_FAILED`.

## 4. Recovery & Resilience

- **Browser Refresh**: `sessionStorage` tracks `checkout_state` and `checkout_bookingId`. If a user refreshes on the Payment page, `CheckoutContext` restores `PAYMENT_PENDING` and resumes exactly where they left off, preventing duplicate bookings.
- **Payment Failure**: User routes to `PaymentFailedPage`. They can click "Retry Payment", which safely resets the state to `PAYMENT_PENDING` without touching the booking backend.

## 5. Booking Confirmation

1. After `PAYMENT_SUCCESS`, a brief loading screen routes to `/checkout/confirmation`.
2. `ConfirmationCard` fetches the final booking data via `GET /api/v1/bookings/:id`.
3. The `CheckoutContext` gracefully self-destructs via `clearCheckoutSession` on unmount to prevent stale data.
4. Module 12 will take over from here to handle actual ticket rendering and QR code generation.
