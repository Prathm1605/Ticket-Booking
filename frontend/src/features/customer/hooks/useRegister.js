import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { customerService } from '../services/customer.service';
import { CUSTOMER_MESSAGES } from '../constants/customer.constants';

export const useRegister = (options = {}) => {
  return useMutationHandler(
    async (data) => {
      return await customerService.register(data);
    },
    {
      successMessage: CUSTOMER_MESSAGES.REGISTER_SUCCESS,
      ...options,
    }
  );
};
