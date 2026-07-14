import React, { createContext, useContext, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useActiveHold, useReleaseHold } from '../hooks/useSeatHold';
import { isHoldValid } from '../utils/hold.utils';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

const HoldContext = createContext();

export const HoldProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const { data: recoveredHold, isLoading: isRecovering } = useActiveHold();
  const releaseHoldMutation = useReleaseHold();

  const clearHoldLocally = useCallback(() => {
    queryClient.setQueryData(QUERY_KEYS.BOOKINGS.HOLD, null);
  }, [queryClient]);

  const initHold = useCallback((holdData) => {
    queryClient.setQueryData(QUERY_KEYS.BOOKINGS.HOLD, { data: holdData });
  }, [queryClient]);

  const activeHold = useMemo(() => {
    if (recoveredHold && isHoldValid(recoveredHold.expiresAt)) {
      return recoveredHold;
    }
    // If it's expired, we could clear it here, but it's pure derived state, 
    // so we just return null. The UI will react correctly.
    return null;
  }, [recoveredHold]);

  const releaseHold = useCallback(async () => {
    if (!activeHold) return;
    try {
      await releaseHoldMutation.mutateAsync(activeHold.holdId);
    } catch (err) {
      console.error('Failed to release hold on server:', err);
    } finally {
      clearHoldLocally();
    }
  }, [activeHold, releaseHoldMutation, clearHoldLocally]);

  const contextValue = {
    activeHold,
    isRecovering,
    initHold,
    releaseHold,
    clearHoldLocally, // Used when server expires it automatically
    hasValidHold: !!activeHold
  };

  return (
    <HoldContext.Provider value={contextValue}>
      {children}
    </HoldContext.Provider>
  );
};

HoldProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useHoldContext = () => {
  const context = useContext(HoldContext);
  if (!context) {
    throw new Error('useHoldContext must be used within a HoldProvider');
  }
  return context;
};
