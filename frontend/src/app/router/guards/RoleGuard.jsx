import React, { lazy, Suspense } from 'react';
import PropTypes from 'prop-types';
import { usePermissions } from '../../../features/auth/hooks/usePermissions';
import { AppPageLoader } from '../../../shared/components';

// Lazy load the default unauthorized fallback
const Unauthorized = lazy(() => import('../../../pages/errors/Unauthorized').then(m => ({ default: m.Unauthorized })));

export const RoleGuard = ({ children, allowedRoles = [], fallback }) => {
  const { hasRole } = usePermissions();

  // If no roles are specified, we assume any authenticated user can access it.
  // Note: ProtectedRoute already handles whether they are logged in or not.
  if (allowedRoles.length === 0) {
    return <>{children}</>;
  }

  const isAuthorized = hasRole(allowedRoles);

  if (!isAuthorized) {
    if (fallback) {
      return <>{fallback}</>;
    }
    return (
      <Suspense fallback={<AppPageLoader />}>
        <Unauthorized />
      </Suspense>
    );
  }

  return <>{children}</>;
};

RoleGuard.propTypes = {
  children: PropTypes.node.isRequired,
  allowedRoles: PropTypes.arrayOf(PropTypes.string),
  fallback: PropTypes.node,
};
