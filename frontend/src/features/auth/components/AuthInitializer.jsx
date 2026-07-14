import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useAuthStore } from '../store/useAuthStore';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { mapCurrentUser } from '../utils/auth.utils';
import { AppPageLoader } from '../../../shared/components';

/**
 * AuthInitializer
 * Wraps the app root. Runs once on startup to restore the user session.
 * Displays a loader while determining auth state.
 */
export const AuthInitializer = ({ children }) => {
  const { setUser, setInitialized, isInitialized } = useAuthStore();
  
  // Attempt to fetch current user
  const { data: userData, isLoading, isError } = useCurrentUser();

  useEffect(() => {
    // If we're done loading (either success or failure)
    if (!isLoading) {
      if (userData && !isError) {
        setUser(mapCurrentUser(userData));
      } else {
        setUser(null);
      }
      setInitialized(true);
    }
  }, [userData, isLoading, isError, setUser, setInitialized]);

  // Block rendering the app until we know who the user is
  if (!isInitialized || isLoading) {
    return <AppPageLoader />;
  }

  return children;
};

AuthInitializer.propTypes = {
  children: PropTypes.node.isRequired,
};
