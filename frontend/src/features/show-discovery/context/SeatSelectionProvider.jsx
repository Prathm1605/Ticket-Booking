import React, { useState, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import toast from 'react-hot-toast';
import { SeatSelectionContext } from './SeatSelectionContext';
import { SEAT_STATUS, MAX_SEATS_PER_BOOKING } from '../constants/seat.constants';

export const SeatSelectionProvider = ({ children }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = useCallback((seat) => {
    if (seat.status !== SEAT_STATUS.AVAILABLE) return;

    setSelectedSeats((prev) => {
      const isSelected = prev.some((s) => s.id === seat.id);

      if (isSelected) {
        // Deselect
        return prev.filter((s) => s.id !== seat.id);
      } else {
        // Select
        if (prev.length >= MAX_SEATS_PER_BOOKING) {
          toast.error(`You can only select up to ${MAX_SEATS_PER_BOOKING} seats per booking.`);
          return prev;
        }
        return [...prev, seat];
      }
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedSeats([]);
  }, []);

  const value = useMemo(() => ({
    selectedSeats,
    toggleSeat,
    clearSelection,
  }), [selectedSeats, toggleSeat, clearSelection]);

  return (
    <SeatSelectionContext.Provider value={value}>
      {children}
    </SeatSelectionContext.Provider>
  );
};

SeatSelectionProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
