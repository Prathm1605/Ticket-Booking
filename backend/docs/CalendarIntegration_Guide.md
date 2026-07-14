# Google Calendar Integration Service (Module 27)

## Overview
The Calendar Integration Service is a presentation-layer module designed to help customers save their booked events into their personal calendars (Google, Apple, Outlook). It provides one-click links and downloadable `.ics` files.

## Architecture

This module has been deliberately engineered to have **zero external API dependencies**. We do not use Google OAuth, and we do not store access tokens. This completely bypasses the friction of asking customers to "Login with Google", providing immediate functionality.

1. **Google URL Generation**: Builds an `action=TEMPLATE` URL which natively drops the customer into their Google Calendar interface with all fields pre-populated.
2. **ICS File Generation**: Builds a highly compliant RFC-5545 `.ics` file using string manipulation.

## RFC-5545 Compliance

To ensure cross-compatibility with Apple Calendar and Outlook:
- **UID**: Each ICS event is locked to a deterministic `UID` formatted as `booking-{bookingId}@ticketbooking.local`. If a user downloads the ICS twice, their calendar software will safely overwrite the existing event rather than duplicate it.
- **DTSTAMP**: Injected dynamically at download time as required by the spec.
- **Timezones (UTC)**: All timestamps are formatted exclusively as `YYYYMMDDTHHmmssZ`. The `Z` suffix forces the target calendar client to resolve the time against the user's localized device timezone.
- **Escaping**: Commas, semicolons, and line breaks are explicitly escaped with `\` in the Title, Description, and Location fields.

## Integration Hooks

- **Module 21 (Booking Confirmation)**: Users can only generate calendars for bookings that are strictly `BOOKING_CONFIRMED`. Cancelled bookings are actively blocked.
- **Module 26 (Notifications)**: (Future) The generated Google Calendar URL can be embedded directly into the Booking Confirmation Email template.

## Testing Strategy
- The URL response is JSON.
- The `.ics` download returns `Content-Type: text/calendar` with a `Content-Disposition: attachment` forcing the browser to download `ticket-{bookingReference}.ics`.
