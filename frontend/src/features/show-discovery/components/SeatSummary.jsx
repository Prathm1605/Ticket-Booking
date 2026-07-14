import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, Divider, Paper } from '@mui/material';
import { useSeatSelection } from '../hooks/useSeatSelection';
import { formatCurrency } from '../../../shared/utils/formatters';
import { calculateSubtotal, groupSeatsByCategory } from '../utils/pricing.utils';
import { ContinueCheckout } from '../../seat-hold/components/ContinueCheckout';
import { HoldTimer } from '../../seat-hold/components/HoldTimer';

export const SeatSummary = () => {
  const { showId } = useParams();
  const { selectedSeats } = useSeatSelection();
  
  const subtotal = calculateSubtotal(selectedSeats);
  const categories = groupSeatsByCategory(selectedSeats);
  const totalCount = selectedSeats.length;

  if (totalCount === 0) {
    return (
      <Paper sx={{ p: 3, position: 'sticky', bottom: 24, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          Select seats to proceed.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper 
      elevation={4} 
      sx={{ 
        p: 3, 
        position: 'sticky', 
        bottom: 24, 
        borderRadius: 3,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'stretch', md: 'center' },
        gap: 3
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {totalCount} Seat{totalCount !== 1 && 's'} Selected
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {Object.entries(categories).map(([catName, data]) => (
            <Typography key={catName} variant="body2" color="text.secondary">
              {data.count} x {catName} ({formatCurrency(data.price)})
            </Typography>
          ))}
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
          Seats: {selectedSeats.map(s => `${s.row}${s.seatNumber}`).join(', ')}
        </Typography>
      </Box>

      <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'flex-end' }, minWidth: 200 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Subtotal
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <HoldTimer />
          <Typography variant="h4" fontWeight={800} color="primary.main">
            {formatCurrency(subtotal)}
          </Typography>
        </Box>
        <ContinueCheckout showId={showId} disabled={totalCount === 0} />
      </Box>
    </Paper>
  );
};
