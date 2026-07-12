# Event Ticket Booking System - Backend

Production-ready backend for an event ticket booking platform similar to BookMyShow.

## Tech Stack
- **Node.js** (ES Modules)
- **Express.js** (REST API)
- **PostgreSQL** (Primary Database)
- **Prisma** (ORM)
- **Redis & BullMQ** (Distributed Locking, Background Jobs)
- **Socket.io** (Real-time seat mapping)

## Prerequisites
- Node.js >= 18
- PostgreSQL >= 14
- Redis >= 6

## Getting Started

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment variables:
   ```bash
   cp .env.example .env
   ```
   *Fill in your database and redis connection strings.*

3. Generate Prisma client and migrate database:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Architecture
See `Architecture.md` for a comprehensive overview of the modular monolith design, concurrency strategy, and database schema.
