import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { authService } from '../services/auth.service';
import { AUTH_MESSAGES, AUTH_STORAGE_KEYS } from '../constants/auth.constants';

export const useLogin = (options = {}) => {
  return useMutationHandler(
    async (credentials) => {
      const data = await authService.login(credentials);
      
      // Save tokens
      if (data.accessToken) {
        localStorage.setItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
      }

      // Handle optional Remember Me
      if (credentials.rememberMe) {
        localStorage.setItem(AUTH_STORAGE_KEYS.REMEMBER_ME, credentials.email);
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEYS.REMEMBER_ME);
      }

      return data;
    },
    {
      successMessage: AUTH_MESSAGES.LOGIN_SUCCESS,
      ...options,
    }
  );
};
