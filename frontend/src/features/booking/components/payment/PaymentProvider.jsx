import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, CircularProgress } from '@mui/material';
import { MockPayment } from './MockPayment';
import { useInitiatePayment } from '../../hooks/useBooking';
import { useCheckoutContext } from '../../context/CheckoutContext';
import { CHECKOUT_STATE } from '../../constants/booking.constants';
import toast from 'react-hot-toast';

/**
 * Provider-agnostic payment wrapper. 
 * Easily swappable with Stripe elements or Razorpay instances in the future.
 */
export const PaymentProvider = ({ bookingId }) => {
  const { mutateAsync: initiatePayment } = useInitiatePayment();
  const { updateState } = useCheckoutContext();
  
  const [paymentSession, setPaymentSession] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let mounted = true;

    const setupPayment = async () => {
      try {
        const data = await initiatePayment({ bookingId });
        if (mounted) {
          setPaymentSession(data);
          setIsInitializing(false);
        }
      } catch (err) {
        if (mounted) {
          toast.error(err.response?.data?.message || 'Failed to initiate payment.');
          updateState(CHECKOUT_STATE.PAYMENT_FAILED);
        }
      }
    };

    if (bookingId) {
      setupPayment();
    }

    return () => {
      mounted = false;
    };
  }, [bookingId, initiatePayment, updateState]);

  if (isInitializing) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
        <CircularProgress sx={{ mb: 2 }} />
        <Typography>Securely initializing payment gateway...</Typography>
      </Box>
    );
  }

  if (!paymentSession) return null;

  return (
    <MockPayment 
      amount={paymentSession.amount} 
      paymentId={paymentSession.paymentId} 
    />
  );
};

PaymentProvider.propTypes = {
  bookingId: PropTypes.string.isRequired,
};
