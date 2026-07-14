import React, { memo } from 'react';
import PropTypes from 'prop-types';
import { Box, Tooltip, Typography } from '@mui/material';
import { SEAT_STATUS } from '../constants/seat.constants';
import { useSeatStatus } from '../hooks/useSeatStatus';
import { useSeatSelection } from '../hooks/useSeatSelection';
import { formatCurrency } from '../../../shared/utils/formatters';

const getSeatColor = (status) => {
  switch (status) {
    case SEAT_STATUS.AVAILABLE:
      return 'background.paper';
    case SEAT_STATUS.SELECTED:
      return 'primary.main';
    case SEAT_STATUS.BOOKED:
    case SEAT_STATUS.HELD:
      return 'action.disabledBackground';
    case SEAT_STATUS.DISABLED:
      return 'error.light';
    default:
      return 'background.paper';
  }
};

const getBorderColor = (status) => {
  if (status === SEAT_STATUS.AVAILABLE) return 'primary.main';
  if (status === SEAT_STATUS.SELECTED) return 'primary.dark';
  return 'transparent';
};

const SeatItemComponent = ({ seat }) => {
  const status = useSeatStatus(seat.status, seat.id);
  const { toggleSeat } = useSeatSelection();

  const isClickable = status === SEAT_STATUS.AVAILABLE || status === SEAT_STATUS.SELECTED;

  const handleClick = () => {
    if (isClickable) {
      toggleSeat(seat);
    }
  };

  const tooltipContent = (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant="caption" fontWeight="bold" display="block">
        Row {seat.row} - Seat {seat.seatNumber}
      </Typography>
      <Typography variant="caption" display="block">
        {seat.category}
      </Typography>
      <Typography variant="caption" display="block">
        {formatCurrency(seat.price)}
      </Typography>
      <Typography variant="caption" display="block" sx={{ mt: 0.5, textTransform: 'capitalize' }}>
        Status: {status.toLowerCase()}
      </Typography>
    </Box>
  );

  return (
    <Tooltip title={tooltipContent} arrow placement="top">
      <Box
        role="button"
        tabIndex={isClickable ? 0 : -1}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label={`Row ${seat.row}, Seat ${seat.seatNumber}, ${seat.category}, ${status}`}
        aria-pressed={status === SEAT_STATUS.SELECTED}
        aria-disabled={!isClickable}
        sx={{
          width: { xs: 24, sm: 32, md: 40 },
          height: { xs: 24, sm: 32, md: 40 },
          bgcolor: getSeatColor(status),
          border: '1px solid',
          borderColor: getBorderColor(status),
          borderRadius: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: isClickable ? 'pointer' : 'not-allowed',
          transition: 'all 0.2s',
          opacity: status === SEAT_STATUS.DISABLED ? 0.3 : 1,
          '&:hover': isClickable && status === SEAT_STATUS.AVAILABLE ? {
            bgcolor: 'primary.light',
            color: 'primary.contrastText',
          } : {},
        }}
      >
        {status === SEAT_STATUS.AVAILABLE && (
          <Typography variant="caption" sx={{ fontSize: { xs: '0.5rem', sm: '0.65rem' }, fontWeight: 600 }}>
            {seat.seatNumber}
          </Typography>
        )}
      </Box>
    </Tooltip>
  );
};

SeatItemComponent.propTypes = {
  seat: PropTypes.shape({
    id: PropTypes.string.isRequired,
    row: PropTypes.string.isRequired,
    col: PropTypes.number,
    seatNumber: PropTypes.string.isRequired,
    category: PropTypes.string,
    price: PropTypes.number,
    status: PropTypes.string,
  }).isRequired,
};

// Memoize to prevent re-renders of the entire seat map when a single seat is toggled
export const SeatItem = memo(SeatItemComponent);
