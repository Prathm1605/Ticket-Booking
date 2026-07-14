import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { authService } from '../services/auth.service';
import { AUTH_MESSAGES } from '../constants/auth.constants';

export const useResetPassword = (options = {}) => {
  return useMutationHandler(
    async (data) => {
      // In a real scenario, this data object would also include a reset token parsed from the URL
      return await authService.resetPassword(data);
    },
    {
      successMessage: AUTH_MESSAGES.RESET_PASSWORD_SUCCESS,
      ...options,
    }
  );
};
