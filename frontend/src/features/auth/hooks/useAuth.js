import { useAuthStore } from '../store/useAuthStore';
import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { authService } from '../services/auth.service';
import { AUTH_MESSAGES } from '../constants/auth.constants';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';

/**
 * React Hook for Authentication Actions
 */
export const useAuth = () => {
  const { user, isAuthenticated, isInitialized, clearSession } = useAuthStore();
  const navigate = useNavigate();

  const { mutate: logout, isPending: isLoggingOut } = useMutationHandler(
    async () => {
      try {
        await authService.logout();
      } catch {
        // Ignore logout errors, we still want to clear local state
        console.warn('Logout API failed, continuing local cleanup');
      }
      
      // Cleanup local state
      clearSession();
      navigate(ROUTES.LOGIN, { replace: true });
    },
    {
      successMessage: AUTH_MESSAGES.LOGOUT_SUCCESS,
    }
  );

  return {
    user,
    isAuthenticated,
    isInitialized,
    logout,
    isLoggingOut,
  };
};
