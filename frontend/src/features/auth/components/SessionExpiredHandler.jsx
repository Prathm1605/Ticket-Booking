import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { AUTH_MESSAGES } from '../constants/auth.constants';
import { ROUTES } from '../../../shared/constants/routes';
// import { toast } from 'react-hot-toast';

/**
 * Session Expired Handler
 * A headless component that listens for 401 expiration events.
 * Performs graceful logout and redirects to login.
 */
export const SessionExpiredHandler = () => {
  const { clearSession, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    // In a real app, you might hook this into a global event emitter
    // emitted by the Axios response interceptor when refresh fails.
    
    const handleSessionExpired = () => {
      if (isAuthenticated) {
        // toast.error(AUTH_MESSAGES.SESSION_EXPIRED);
        console.error(AUTH_MESSAGES.SESSION_EXPIRED);
        clearSession();
        navigate(ROUTES.LOGIN, { replace: true });
      }
    };

    window.addEventListener('auth:session_expired', handleSessionExpired);
    return () => {
      window.removeEventListener('auth:session_expired', handleSessionExpired);
    };
  }, [clearSession, isAuthenticated, navigate]);

  return null;
};
