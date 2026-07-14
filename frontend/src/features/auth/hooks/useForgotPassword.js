import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { authService } from '../services/auth.service';
import { AUTH_MESSAGES } from '../constants/auth.constants';

export const useForgotPassword = (options = {}) => {
  return useMutationHandler(
    async ({ email }) => {
      return await authService.forgotPassword(email);
    },
    {
      successMessage: AUTH_MESSAGES.FORGOT_PASSWORD_SUCCESS,
      ...options,
    }
  );
};
