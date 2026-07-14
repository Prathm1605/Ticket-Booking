import { useMemo } from 'react';
import { useSeatSelection } from './useSeatSelection';
import { SEAT_STATUS } from '../constants/seat.constants';

/**
 * Custom hook to determine the effective status of a seat.
 * Combines backend status with local frontend selection state.
 * @param {string} backendStatus - Status from the API
 * @param {string} seatId - Unique seat identifier
 * @returns {string} Effective SEAT_STATUS
 */
export const useSeatStatus = (backendStatus, seatId) => {
  const { selectedSeats } = useSeatSelection();

  return useMemo(() => {
    // If backend says it's unavailable, backend wins.
    if (backendStatus !== SEAT_STATUS.AVAILABLE) {
      return backendStatus;
    }

    // If backend says AVAILABLE, check if we've selected it locally
    const isSelectedLocally = selectedSeats.some((s) => s.id === seatId);
    
    if (isSelectedLocally) {
      return SEAT_STATUS.SELECTED;
    }

    return SEAT_STATUS.AVAILABLE;
  }, [backendStatus, seatId, selectedSeats]);
};
