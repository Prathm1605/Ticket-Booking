import { ROLES } from './roles';

/**
 * Granular Permission Matrix
 * Defines specific actions a user can perform.
 */

export const PERMISSIONS = {
  EVENT_CREATE: 'EVENT_CREATE',
  EVENT_UPDATE: 'EVENT_UPDATE',
  EVENT_DELETE: 'EVENT_DELETE',
  BOOKING_CREATE: 'BOOKING_CREATE',
  BOOKING_CANCEL: 'BOOKING_CANCEL',
  USER_MANAGE: 'USER_MANAGE',
  TICKET_VALIDATE: 'TICKET_VALIDATE',
};

// Maps roles to their allowed permissions
export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    PERMISSIONS.EVENT_CREATE,
    PERMISSIONS.EVENT_UPDATE,
    PERMISSIONS.EVENT_DELETE,
    PERMISSIONS.USER_MANAGE,
    PERMISSIONS.BOOKING_CANCEL,
    PERMISSIONS.TICKET_VALIDATE,
  ],
  [ROLES.ORGANIZER]: [
    PERMISSIONS.EVENT_CREATE,
    PERMISSIONS.EVENT_UPDATE,
    PERMISSIONS.EVENT_DELETE,
    PERMISSIONS.TICKET_VALIDATE,
  ],
  [ROLES.CUSTOMER]: [
    PERMISSIONS.BOOKING_CREATE,
    PERMISSIONS.BOOKING_CANCEL,
  ],
};

/**
 * Helper to check if a user role has a specific permission
 */
export const hasPermission = (userRole, permission) => {
  if (!userRole || !ROLE_PERMISSIONS[userRole]) return false;
  return ROLE_PERMISSIONS[userRole].includes(permission);
};

/**
 * Helper to check if a user role has at least one of the specified roles
 */
export const hasAnyRole = (userRole, allowedRoles = []) => {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
};

/**
 * Helper to determine if navigation item should be visible to a user
 */
export const canAccessNavigation = (navItem, user) => {
  if (!navItem) return false;
  
  // If no auth is required, everyone can see it
  if (navItem.requiresAuth === false) return true;
  
  // If auth is required but no user is logged in
  if (navItem.requiresAuth !== false && !user) return false;

  // If specific roles are required
  if (navItem.allowedRoles && navItem.allowedRoles.length > 0) {
    return hasAnyRole(user.role, navItem.allowedRoles);
  }

  // If specific permissions are required (for future extensibility)
  if (navItem.requiredPermissions && navItem.requiredPermissions.length > 0) {
    return navItem.requiredPermissions.every(permission => hasPermission(user.role, permission));
  }

  // If auth is required but no specific roles/permissions are set
  return true;
};
