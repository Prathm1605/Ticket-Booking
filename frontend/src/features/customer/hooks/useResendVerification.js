import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { customerService } from '../services/customer.service';
import { CUSTOMER_MESSAGES } from '../constants/customer.constants';

export const useResendVerification = (options = {}) => {
  return useMutationHandler(
    async (email) => {
      return await customerService.resendVerification(email);
    },
    {
      successMessage: CUSTOMER_MESSAGES.RESEND_SUCCESS,
      ...options,
    }
  );
};
