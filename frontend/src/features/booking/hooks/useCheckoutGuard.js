import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckoutContext } from '../context/CheckoutContext';
import { CHECKOUT_STATE } from '../constants/booking.constants';

export const useCheckoutGuard = (requiredStates = []) => {
  const navigate = useNavigate();
  const { state, isRecovering } = useCheckoutContext();

  useEffect(() => {
    if (isRecovering) return;

    if (requiredStates.length > 0 && !requiredStates.includes(state)) {
      // Logic to resolve where to go if state is invalid
      switch (state) {
        case CHECKOUT_STATE.REVIEW:
          navigate('/checkout', { replace: true });
          break;
        case CHECKOUT_STATE.PAYMENT_PENDING:
        case CHECKOUT_STATE.PAYMENT_PROCESSING:
          navigate('/checkout/payment', { replace: true });
          break;
        case CHECKOUT_STATE.PAYMENT_SUCCESS:
        case CHECKOUT_STATE.BOOKING_CONFIRMED:
          navigate('/checkout/confirmation', { replace: true });
          break;
        case CHECKOUT_STATE.PAYMENT_FAILED:
          navigate('/checkout/payment-failed', { replace: true });
          break;
        default:
          navigate('/', { replace: true });
      }
    }
  }, [state, requiredStates, navigate, isRecovering]);

  return { isRecovering, state };
};
