import { useContext } from 'react';
import { SeatSelectionContext } from '../context/SeatSelectionContext';

/**
 * Hook to access global seat selection state
 */
export const useSeatSelection = () => {
  const context = useContext(SeatSelectionContext);
  if (!context) {
    throw new Error('useSeatSelection must be used within a SeatSelectionProvider');
  }
  return context;
};
