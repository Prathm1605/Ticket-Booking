# Customer Registration & Authentication Flow

## Overview

The Customer Registration module handles onboarding new users, verifying their email addresses, and integrating with the centralized authentication flow.

## Routing Flow

- **`/register` (RegisterPage)**: Public entry point for new customers. Displays the `RegisterForm`.
- **Post-Registration (VerificationPending)**: Renders after successful form submission. Shows "Check your email" with options to resend the verification link or change email.
- **`/verify-email?token=...` (VerifyEmailPage)**: Landing page for the email link. Automatically triggers `useVerifyEmail` to validate the token with the backend.
- **Post-Verification (VerificationSuccess)**: Shows success message and routes the user to `/login`.
- **`/login` (LoginForm)**: Standard login flow. On success, `useLogin` receives the user object and access token.

## UI States

### Register Form
- **Validation**: Strict Zod validation including password complexity, matching confirm password, and T&C acceptance.
- **Strength Indicator**: Real-time password strength meter (0-4 blocks).

### Resend Verification
- **Cooldown**: Client-side throttling using `localStorage` ensures users cannot spam the resend endpoint. Survives accidental page reloads.

## Backend Integration
All requests are routed through `customer.service.js`:
- `POST /api/v1/customers/register` (Requires: firstName, lastName, email, phoneNumber, password, confirmPassword)
- `POST /api/v1/customers/verify-email?token=...`
- `POST /api/v1/customers/resend-verification` (Payload: { email })
- Profile endpoints: `getProfile`, `updateProfile`, `deleteProfile` are pre-stubbed for Module 13.

## Redirection Rules (RBAC)
On login, `getDefaultRedirect` evaluates the `user.role` from the API response and redirects:
- `CUSTOMER` -> `/events`
- `ORGANIZER` -> `/organizer/dashboard`
- `ADMIN` -> `/admin/dashboard`
