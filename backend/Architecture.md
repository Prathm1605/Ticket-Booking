# System Architecture & Database Design

This document details the architectural decisions and system design for the production-ready Event Ticket Booking System.

## High Level Design (HLD)
The system is a 3-tier distributed architecture:
- **Presentation Layer:** React.js Single Page Application (SPA).
- **Application Layer:** Node.js / Express.js REST API and Socket.io server. Includes a background worker process running BullMQ.
- **Data Layer:** PostgreSQL as the primary persistent store, and Redis for distributed locking, caching, and message queuing.

## Architecture Style
**Modular Monolith:** A single deployable backend application divided into domain modules (Feature-Sliced Design). Allows sharing a single database and deployment pipeline while keeping the code clean enough to split into microservices later.

## Core Workflows

### Concurrency Strategy (Redis Lock)
1. **Acquire Redis Lock** for the specific seat(s).
2. **Verify Seat Status** in PostgreSQL to ensure it's truly available.
3. **Create Hold** in the database.
4. **Release Redis Lock**.

### Grouped Hold Model
A `Hold` represents a single checkout session. `Holds` -> `HoldSeats` -> `ShowSeats`.
If a user selects 4 seats, 1 BullMQ delayed job is created. If it expires, all 4 seats are released simultaneously.

### Booking Flow
1. **Hold:** User selects seats. System acquires Redis Lock -> Verifies DB -> Creates Hold -> Releases Redis Lock.
2. **Countdown:** A BullMQ delayed job is scheduled to release the hold after the TTL (e.g., 10 minutes).
3. **Booking:** User confirms booking. Database transaction marks seats as booked and records the transaction.
4. **Release Hold Job:** The delayed BullMQ job scheduled in step 2 is canceled.
5. **Notification Queue:** The booking data is pushed to the BullMQ Notification Queue.

## Folder Structure
```text
backend/
├── prisma/
├── src/
│   ├── config/          # Instantiates DB, Redis, BullMQ, Envs
│   ├── core/            # Global error handlers, request loggers
│   ├── constants/       # Global constants, error codes
│   ├── middlewares/     # Auth, Roles, Rate Limiting
│   ├── utils/           # Stateless helper functions
│   ├── shared/          # Domain-agnostic modules
│   ├── features/        # Modular Monolith domains (controllers, services, repositories)
│   ├── jobs/            # BullMQ worker execution
│   ├── socket/          # WebSocket event handling
│   ├── docs/            # Swagger definitions
│   └── tests/           # Unit & integration tests
```
