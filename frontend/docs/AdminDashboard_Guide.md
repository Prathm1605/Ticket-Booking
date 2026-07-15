# Admin Dashboard Guide

## 1. Overview
The **Admin Dashboard** (`src/features/admin-dashboard`) serves as the central hub for platform administrators. It provides a read-only, high-level overview of the system's operational metrics, revenue data, bookings, and user activity.

## 2. Architecture & RBAC
- **Route Guarding**: The dashboard is restricted to users with the `ADMIN` role. This is enforced by `RoleGuard` in `src/app/router/admin.routes.jsx`. Unauthorized users will be redirected.
- **Data Source**: The primary data source is the single aggregated endpoint `GET /api/v1/dashboard/admin`.
- **Hooks**: Data fetching is handled by `useAdminDashboard`, which uses React Query for caching.

## 3. Data Mapping & Conditional Rendering
The backend may not always return every field (e.g., if there is no activity). The `dashboard.mapper.js` safely normalizes the payload. 
- If `platformActivity` is empty or missing, the UI gracefully omits the activity timeline.
- If `systemStatus` is unavailable, the System Status card is not rendered.

## 4. Components
- **KpiCards**: Displays core metrics (Revenue, Bookings, Customers, Organizers, Events, Validations).
- **Charts (Recharts)**:
  - `RevenueChart`: An Area chart tracking revenue.
  - `BookingChart`: A Doughnut chart for booking statuses.
  - `UserDistributionChart`: A Doughnut chart visualizing the split between Customers, Organizers, and Admins.
- **Tables**: `RecentBookingsTable`, `RecentEventsTable`, `RecentUsersTable`. All tables memoize their props and render up to 5 of the most recent records.
- **QuickActions**: Provides standard administrative shortcuts.

## 5. Caching and Refresh Strategy
- **React Query Cache**: The dashboard queries are cached for 5 minutes (`STALE_TIME`).
- **Refresh Button**: The manual refresh button triggers `queryClient.invalidateQueries` rather than forcing a hard page reload. This preserves state and leverages background refetching.

## 6. UI States
- **Skeleton State (`DashboardSkeleton`)**: Exact structural replica shown while data is loading to prevent layout shifts.
- **Empty State (`EmptyDashboard`)**: Shown when metrics are legitimately 0 (e.g., brand new deployment).
- **Error State (`DashboardError`)**: Captures network or API errors with a safe, user-friendly fallback and a retry action.
