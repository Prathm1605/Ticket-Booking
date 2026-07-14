# Postman Testing Guide

## 1. Import Collection & Environment
- Import the generated `.json` Collection files located in the `docs/` directory into Postman.
- Ensure you have configured a base environment with `baseUrl` set to `http://localhost:3000`.

## 2. Authentication (Login First)
Most endpoints are protected via JWT.
1. Execute `POST /api/v1/auth/login`.
2. Grab the `accessToken` from the response.
3. Postman is configured to automatically inject this token into `{{adminToken}}` or `{{customerToken}}` variables if you run the built-in Postman pre-request scripts, otherwise manually set it in your Bearer Auth tab.

## 3. Refresh Token Flow
- The login endpoint sets an `httpOnly` cookie containing the Refresh Token.
- Postman automatically stores this cookie.
- Execute `POST /api/v1/auth/refresh` to seamlessly fetch a new access token without re-entering credentials.

## 4. End-to-End Testing Order
To test the full lifecycle, execute the endpoints in this exact order:
1. **Admin**: Create Venue -> Create Hall -> Create Seats -> Create Seat Categories
2. **Organizer**: Create Event -> Create Show -> Create Show Pricing -> Generate Show Seats
3. **Customer**: Discover Shows -> Hold Seats -> Create Booking -> Initiate Payment -> Verify Payment
4. **Scanner App**: Get Ticket details -> Validate QR Token
