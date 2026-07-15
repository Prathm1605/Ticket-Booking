# Event Ticket Booking System

A complete MERN-like stack (PostgreSQL, Express, React, Node) enterprise-level application for booking event and concert tickets, built to gracefully handle high concurrency and sell-out scenarios.

## Features

*   **Real-time Seat Map:** Visual grid showing available, held, and booked seats synced live via WebSockets (Socket.io).
*   **High-Concurrency Seat Holds:** Redis-backed locking mechanism with BullMQ TTL schedulers to prevent double-booking.
*   **Waitlist Auto-Assignment:** Fully automated waiting list that offers cancelled or abandoned seats to the next person in line via time-limited email notifications.
*   **QR Code Ticketing:** Secure booking references delivered with QR codes.
*   **Role-based Access:** Dedicated portals for Customers, Organizers, and Admins.

## Project Structure

The project is structured as a Modular Monolith with separate frontend and backend workspaces.

*   `/backend` - Node.js, Express, PostgreSQL (Prisma), Redis, BullMQ.
*   `/frontend` - React 19, Vite, Material UI (MUI), Zustand, React Query.

## Setup Guide

### 1. Database & Infrastructure Requirements
*   Node.js v18+
*   PostgreSQL v14+
*   Redis v6+

### 2. Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Copy environment variables: `cp .env.example .env`
4. Update `.env` with your Postgres URL, Redis connection string, and SMTP credentials.
5. Apply database schema: `npm run prisma:generate` and `npm run prisma:migrate`
6. Start the server: `npm run dev`

### 3. Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Copy environment variables: `cp .env.example .env.development`
4. Start the development server: `npm run dev`

## Documentation & Deliverables

*   **API Documentation:** Once the backend is running, access the Swagger UI at `http://localhost:5000/api/docs`.
*   **Database Schema:** The complete DB schema is located at `backend/prisma/schema.prisma`.
*   **System Design & Logic:** Please review `System_Design.md` in the root folder for an in-depth explanation of the Seat Hold TTL, Waitlist logic, and Concurrency strategies.

## Deployment

*   **Backend:** Can be deployed to Render or Railway via Docker or native Node environments. Ensure Redis and PostgreSQL add-ons are attached.
*   **Frontend:** Can be deployed to Vercel or Netlify. Set the `VITE_API_URL` environment variable to your hosted backend URL.
