import { useState, useEffect, useCallback } from 'react';
import { calculateRemainingTime } from '../utils/timer.utils';

/**
 * Custom hook to manage local timer synced with server expiresAt
 */
export const useHoldTimer = (expiresAt, onExpire) => {
  const [remainingTime, setRemainingTime] = useState(() => 
    expiresAt ? calculateRemainingTime(expiresAt) : 0
  );

  const updateTimer = useCallback(() => {
    if (!expiresAt) {
      setRemainingTime(0);
      return;
    }

    const remaining = calculateRemainingTime(expiresAt);
    setRemainingTime(remaining);
    
    if (remaining <= 0 && onExpire) {
      onExpire();
    }
  }, [expiresAt, onExpire]);

  useEffect(() => {
    if (!expiresAt) return;

    // Initial check
    // eslint-disable-next-line react-hooks/set-state-in-effect
    updateTimer();

    // Set up interval
    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, [expiresAt, updateTimer]);

  return remainingTime;
};
