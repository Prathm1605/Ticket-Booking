import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { CHECKOUT_STATE } from '../constants/booking.constants';
import { useHoldContext } from '../../seat-hold/context/HoldContext';

const CheckoutContext = createContext();

export const CheckoutProvider = ({ children }) => {
  const { activeHold, isRecovering: isHoldRecovering } = useHoldContext();
  
  // FSM State
  const [state, setState] = useState(CHECKOUT_STATE.REVIEW);
  
  // Persisted data across checkout
  const [bookingId, setBookingId] = useState(() => {
    // Basic sync recovery from sessionStorage
    return sessionStorage.getItem('checkout_bookingId') || null;
  });

  // State initialization / Recovery logic
  useEffect(() => {
    if (isHoldRecovering) return;

    const savedState = sessionStorage.getItem('checkout_state');
    const savedBookingId = sessionStorage.getItem('checkout_bookingId');

    if (savedState && savedBookingId) {
      // Restore pending payment flow
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(savedState);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBookingId(savedBookingId);
    } else if (activeHold) {
      // Start fresh
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(CHECKOUT_STATE.REVIEW);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBookingId(null);
    } else {
      // Invalid state (no hold, no booking) -> handled by CheckoutGuard
    }
  }, [isHoldRecovering, activeHold]);

  const updateState = useCallback((newState) => {
    setState(newState);
    sessionStorage.setItem('checkout_state', newState);
  }, []);

  const updateBookingId = useCallback((id) => {
    setBookingId(id);
    if (id) {
      sessionStorage.setItem('checkout_bookingId', id);
    } else {
      sessionStorage.removeItem('checkout_bookingId');
    }
  }, []);

  const clearCheckoutSession = useCallback(() => {
    setState(CHECKOUT_STATE.REVIEW);
    setBookingId(null);
    sessionStorage.removeItem('checkout_state');
    sessionStorage.removeItem('checkout_bookingId');
  }, []);

  // Compute pending protection
  const isPending = useMemo(() => {
    return [
      CHECKOUT_STATE.CREATING_BOOKING,
      CHECKOUT_STATE.PAYMENT_PROCESSING
    ].includes(state);
  }, [state]);

  const contextValue = {
    state,
    updateState,
    bookingId,
    updateBookingId,
    clearCheckoutSession,
    isRecovering: isHoldRecovering,
    isPending,
    activeHold
  };

  return (
    <CheckoutContext.Provider value={contextValue}>
      {children}
    </CheckoutContext.Provider>
  );
};

CheckoutProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useCheckoutContext = () => {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckoutContext must be used within a CheckoutProvider');
  }
  return context;
};
