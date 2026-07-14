import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider } from '@mui/material';
import { formatCurrency } from '../../../shared/utils/formatters';
import { calculateTaxes, calculateConvenienceFee, calculateGrandTotal } from '../utils/checkout.utils';

export const PriceBreakdown = ({ subtotal }) => {
  const taxes = calculateTaxes(subtotal);
  const fees = calculateConvenienceFee(subtotal);
  const total = calculateGrandTotal(subtotal);

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6" gutterBottom>
        Price Breakdown
      </Typography>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" color="text.secondary">Tickets Subtotal</Typography>
        <Typography variant="body2" fontWeight={600}>{formatCurrency(subtotal)}</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" color="text.secondary">Taxes</Typography>
        <Typography variant="body2" fontWeight={600}>{formatCurrency(taxes)}</Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="body2" color="text.secondary">Convenience Fee</Typography>
        <Typography variant="body2" fontWeight={600}>{formatCurrency(fees)}</Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="subtitle1" fontWeight={700}>Grand Total</Typography>
        <Typography variant="h5" fontWeight={800} color="primary.main">
          {formatCurrency(total)}
        </Typography>
      </Box>
    </Box>
  );
};

PriceBreakdown.propTypes = {
  subtotal: PropTypes.number.isRequired,
};
