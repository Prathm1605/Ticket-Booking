# Organizer Dashboard Architecture & Guide

## Overview

The Organizer Dashboard (Part 3A) provides a high-level overview of an organizer's events, bookings, revenue, and occupancy. This module is strictly read-only and designed to present aggregated metrics without calculating business logic on the frontend.

## API Mapping

The dashboard relies primarily on the `/api/v1/dashboard/organizer` endpoint. The frontend service gracefully falls back to individual reporting endpoints if chart data is not included in the main overview payload.

### Endpoints
- `GET /api/v1/dashboard/organizer`: Returns KPIs, top events, recent bookings, and optionally chart data.
- `GET /api/v1/reports/revenue`: Fetches revenue timeline (fallback).
- `GET /api/v1/reports/bookings`: Fetches booking status distribution (fallback).

### KPI Definitions
- **Total Revenue**: Sourced directly from `data.kpis.totalRevenue`.
- **Total Bookings**: Sourced directly from `data.kpis.totalBookings`.
- **Published Events**: Sourced directly from `data.kpis.publishedEvents`.
- **Average Occupancy**: Sourced directly from `data.kpis.averageOccupancy`. 
*(Note: No metrics are computed client-side. If the backend omits a field, the dashboard safely defaults to 0 or hides the metric).*

## Refresh Strategy

The dashboard utilizes React Query's `invalidateQueries()` mechanism for manual refreshes. 
- When the user clicks the "Refresh" icon in the header, the `ORGANIZER_DASHBOARD`, `REVENUE_REPORT`, and `BOOKING_REPORT` query keys are invalidated. 
- This triggers a seamless background refetch without unmounting the components, providing a smooth user experience.
- The `DashboardHeader` component displays a loading spinner during background refetches and shows the `lastRefreshed` timestamp.

## RBAC & Security

Access to this module is protected at multiple layers:
1. **Routing Layer**: `ProtectedRoute` verifies the user is authenticated.
2. **Role Layer**: `RoleGuard` restricts the route exclusively to users with the `ORGANIZER` role. Access attempts by customers or unauthorized users are intercepted and redirected to `/unauthorized`.
3. **API Layer**: The backend enforces `requireRole('ORGANIZER')` on the dashboard endpoints.

## UI States

- **Loading**: Implemented via `DashboardSkeleton`, displaying shimmer placeholders matching the exact grid layout of the loaded dashboard to prevent layout shifts.
- **Empty State**: Handled via `EmptyDashboard`. Triggers when the user has 0 published events and 0 bookings, prompting them to create their first event.
- **Error State**: Handled via `DashboardError`, rendering a standardized error illustration with a "Try Again" action that triggers a query invalidation.
- **Charts**: Utilizes `recharts` for responsive, accessible data visualization (Line/Area for Revenue, Pie/Doughnut for Bookings). Chart colors dynamically adapt to the application's MUI theme (`theme.palette`).
