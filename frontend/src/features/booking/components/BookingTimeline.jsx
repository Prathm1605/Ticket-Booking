import React from 'react';
import { Stepper, Step, StepLabel, Box } from '@mui/material';
import { useCheckoutContext } from '../context/CheckoutContext';
import { CHECKOUT_STATE } from '../constants/booking.constants';

const steps = ['Seat Hold', 'Review', 'Payment', 'Confirmation'];

export const BookingTimeline = () => {
  const { state } = useCheckoutContext();

  let activeStep = 1; // Default to Review (Seat Hold is step 0, already done)

  switch (state) {
    case CHECKOUT_STATE.REVIEW:
    case CHECKOUT_STATE.CREATING_BOOKING:
      activeStep = 1;
      break;
    case CHECKOUT_STATE.PAYMENT_PENDING:
    case CHECKOUT_STATE.PAYMENT_PROCESSING:
    case CHECKOUT_STATE.PAYMENT_FAILED:
      activeStep = 2;
      break;
    case CHECKOUT_STATE.PAYMENT_SUCCESS:
    case CHECKOUT_STATE.BOOKING_CONFIRMED:
      activeStep = 3;
      break;
    default:
      activeStep = 1;
  }

  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};
