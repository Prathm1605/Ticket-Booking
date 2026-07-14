# System Architecture

The platform follows a **Modular Monolith** pattern. Features are cleanly separated into domains but deployed as a single process, ensuring strict transactional boundaries without the complexity of microservices.

## Request Flow Diagram

```mermaid
graph TD
    Client[Client Request] --> Route[Router / Route Handler]
    Route --> AuthMiddleware[Auth & RBAC Middleware]
    AuthMiddleware --> Controller[Controller]
    Controller --> Service[Service Layer]
    Service --> Repository[Repository Layer]
    Repository --> Prisma[Prisma ORM]
    Prisma --> DB[(PostgreSQL)]
```

## Layered Architecture Responsibilities
- **Controllers**: Handle HTTP mechanics (req/res), invoke services, and standardize outputs.
- **Services**: House all business logic, orchestration, and math. They commit multi-repo operations via interactive Prisma transactions (`$transaction`).
- **Repositories**: Strictly deal with data access (`find`, `aggregate`, `create`). They contain zero mathematical logic.

## Key Subsystems

### 1. Redis Seat Hold Engine
Concurrency conflicts are avoided during checkout using Redis. When a user selects a seat, an atomic lock (Hold) is created in Redis with a TTL. If another user attempts to select it, they are instantly rejected.

### 2. Notification Framework
We utilize a unified `sendNotification()` dispatcher. It operates outside the core Prisma transaction (using `.catch()`) to guarantee that an email provider outage never rolls back a successful booking.

### 3. QR Ticket Validation
QR tokens are securely hashed and appended to Bookings upon successful payment. At the venue gate, the `POST /tickets/validate` endpoint instantly matches the token and flips `checkedInAt`, permanently preventing duplicate entry.

### 4. Socket.IO Real-Time Engine
Socket.IO broadcasts seat status changes (`HELD`, `RELEASED`, `BOOKED`) strictly to clients subscribed to specific `showId` rooms, keeping the UI instantly synchronized with backend state without polling.
