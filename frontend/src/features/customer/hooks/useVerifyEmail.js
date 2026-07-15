import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { customerService } from '../services/customer.service';
import { CUSTOMER_MESSAGES } from '../constants/customer.constants';

export const useVerifyEmail = (options = {}) => {
  return useMutationHandler(
    async (token) => {
      return await customerService.verifyEmail(token);
    },
    {
      successMessage: CUSTOMER_MESSAGES.VERIFY_SUCCESS,
      ...options,
    }
  );
};
