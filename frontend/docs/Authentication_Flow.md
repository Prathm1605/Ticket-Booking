# Frontend Authentication Flow

This document details the complete frontend authentication lifecycle. It provides an architectural overview of how authentication state is managed, persisted, and verified across the application.

## 1. Application Startup & Initialization

When the application first loads:

1. The `AuthInitializer` component (which wraps the root layout) mounts.
2. It executes `useCurrentUser()`, which makes a request to `/api/v1/auth/me`.
3. **If successful:** The backend returns the user profile. `mapCurrentUser()` sanitizes the response, and `useAuthStore`'s `setUser()` updates the global Zustand state with the active user. `isAuthenticated` becomes `true`.
4. **If failed/no token:** The store is initialized with `user: null` and `isAuthenticated: false`.
5. Only after this sequence completes does `isInitialized` become `true`, dismissing the global loading spinner and rendering the app.

## 2. Protected Routing

When a user attempts to navigate to a restricted URL:

- **`ProtectedRoute`**: Verifies `isAuthenticated`.
  - If `false`, the user is immediately redirected to `/login`. The intended destination is saved in the router state (`state.from`) so they can be smoothly redirected back after a successful login.
- **`PublicRoute (guestOnly=true)`**: Ensures logged-in users cannot access guest-only pages like `/login` or `/register`.
  - If an authenticated user visits `/login`, they are redirected using `getDefaultRedirect(user)`.

## 3. Role-Based Access Control (RBAC) & Permissions

The application uses a granular permission matrix instead of broad string comparisons.

- **`roles.js`**: Defines the base roles (`ADMIN`, `ORGANIZER`, `CUSTOMER`).
- **`permissions.js`**: Maps granular actions (`EVENT_CREATE`, `BOOKING_CANCEL`) to roles.
- **`RoleGuard`**: A component wrapper that takes an `allowedRoles` array. If the user does not possess the correct role, it renders a fallback component or the standardized `<Unauthorized />` page.
- **`canAccessNavigation()`**: A helper used inside layout sidebars to dynamically hide navigation items the user does not have permission to view.

## 4. Token Refresh & Expiration (Axios Interceptor)

The backend handles the Refresh Token via an `HttpOnly` cookie. The frontend handles the Access Token via a short-lived storage variable.

1. If an API request fails with `401 Unauthorized`, the Axios `responseErrorInterceptor` intercepts it.
2. It pauses all outgoing requests and places them in a queue.
3. It attempts to silently request a new access token from the backend refresh endpoint.
4. **If successful:** It resumes the queued requests with the new token. The user experiences no interruption.
5. **If failed:** The session has truly expired. The interceptor clears local storage and dispatches a global `auth:session_expired` event.

## 5. Graceful Expiration & Logout

- **`SessionExpiredHandler`**: A headless component listening for the `auth:session_expired` event. When triggered, it fires a toast notification, clears the React Query cache, resets the Auth Context, and forces a redirect to `/login`.
- **Manual Logout**: When the user clicks Logout, `useAuth` calls the backend `/auth/logout` endpoint, and then performs the identical cleanup routine.

## Architecture Guidelines

- **Never use Axios directly inside components.** All requests must go through `apiClient.js` to ensure the interceptor can attach tokens and handle refresh loops.
- **Never compare role strings manually.** Always use `usePermissions().hasRole()` or `hasPermission()`.
- **Never mutate the React Query cache manually for Auth.** Always use the helpers in `queryCache.js`.
