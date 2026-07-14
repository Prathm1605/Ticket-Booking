import React from 'react';
import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../../features/auth/store/useAuthStore';
import { getDefaultRedirect } from '../../../features/auth/utils/auth.utils';

export const PublicRoute = ({ children, guestOnly = false }) => {
  const { isAuthenticated, user } = useAuthStore();

  // If this route is strictly for guests (e.g., Login/Register pages)
  // and the user is already authenticated, redirect them out
  if (guestOnly && isAuthenticated) {
    const redirectPath = getDefaultRedirect(user);
    return <Navigate to={redirectPath} replace />;
  }

  // Otherwise, allow access (for truly public pages like Landing, Terms, etc.)
  return <>{children}</>;
};

PublicRoute.propTypes = {
  children: PropTypes.node.isRequired,
  guestOnly: PropTypes.bool,
};
