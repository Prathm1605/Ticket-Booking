import { useAuthStore } from '../store/useAuthStore';
import { hasPermission, hasAnyRole } from '../constants/permissions';

/**
 * React Hook for checking user permissions and roles
 */
export const usePermissions = () => {
  const { user, isAuthenticated } = useAuthStore();

  return {
    can: (permission) => isAuthenticated && hasPermission(user?.role, permission),
    hasRole: (allowedRoles) => isAuthenticated && hasAnyRole(user?.role, allowedRoles),
    isAdmin: isAuthenticated && user?.role === 'ADMIN',
    isOrganizer: isAuthenticated && user?.role === 'ORGANIZER',
    isCustomer: isAuthenticated && user?.role === 'CUSTOMER',
    role: user?.role,
  };
};
