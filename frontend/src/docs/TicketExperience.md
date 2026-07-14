# Customer Ticket Lifecycle

The customer ticket lifecycle in this system moves through the following stages, utilizing different feature modules along the way.

## 1. Seat Hold (Module 10)
Customers browse shows and select their seats. This places a temporary hold on the seats via Redis. If successful, the user proceeds to checkout.

## 2. Booking (Module 11)
The hold is upgraded into a pending booking in the database. The `CheckoutContext` transitions the UI into a payment pending state.

## 3. Payment (Module 11)
The user interacts with the payment provider. A webhook or direct mock response verifies the payment status. If successful, the pending booking becomes `CONFIRMED`.

## 4. Booking Confirmation (Module 11)
A simple confirmation screen that the payment was successful. It provides a direct link to the My Tickets area or event discovery.

## 5. My Tickets (Module 12)
Customers can view their purchased tickets here. Tickets are categorized into Upcoming, Today, Past, and Cancelled. Users can search by Event Name, Venue, or Booking Reference. The backend calculates these lists securely and efficiently.

## 6. Ticket Details & QR Code (Module 12)
By clicking on a specific ticket, customers see their detailed ticket layout.
- The `TicketDetailsPage` forcefully auto-refreshes data on load to ensure sync.
- A dynamically generated Base64 QR Code image is provided by the backend (Module 12 explicitly avoids frontend QR generation to preserve the backend as the source of truth).
- A centralized `TICKET_STATUS` is displayed (`CONFIRMED`, `USED`, `CANCELLED`, `EXPIRED`).
- Integration options like "Add to Google Calendar" or "Download ICS" are provided for scheduling ease.

## Future: Validation & Check-in (Module 14+)
While the customer can view the QR code, actual validation and state changes (from `CONFIRMED` to `USED`) are handled strictly by the Venue Staff through the validation API. This guarantees isolation and security.
