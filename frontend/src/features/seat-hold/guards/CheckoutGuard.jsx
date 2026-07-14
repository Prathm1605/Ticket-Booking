import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useHoldContext } from '../context/HoldContext';
import { AppPageLoader } from '../../../shared/components';

export const CheckoutGuard = () => {
  const { hasValidHold, isRecovering } = useHoldContext();

  if (isRecovering) {
    return <AppPageLoader />;
  }

  if (!hasValidHold) {
    // No active hold, redirect to events discovery
    return <Navigate to="/events" replace />;
  }

  return <Outlet />;
};
