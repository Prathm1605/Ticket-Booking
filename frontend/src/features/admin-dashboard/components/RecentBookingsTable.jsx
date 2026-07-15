import React, { memo } from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import { AppCard } from '../../../shared/components';
import { formatCurrency } from '../../../shared/utils/formatters';

export const RecentBookingsTable = memo(({ bookings }) => {
  if (!bookings || bookings.length === 0) {
    return (
      <AppCard sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No recent bookings found</Typography>
      </AppCard>
    );
  }

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED': return 'success';
      case 'PENDING': return 'warning';
      case 'CANCELLED': return 'error';
      case 'REFUNDED': return 'info';
      default: return 'default';
    }
  };

  return (
    <AppCard sx={{ p: 0, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>Recent Bookings</Typography>
        <Button size="small" variant="text">View All</Button>
      </Box>
      <Box sx={{ overflowX: 'auto', flexGrow: 1 }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <Box component="thead" sx={{ bgcolor: 'background.default' }}>
            <Box component="tr">
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Reference</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Customer</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Event</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Amount</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Status</Box>
            </Box>
          </Box>
          <Box component="tbody">
            {bookings.slice(0, 5).map((booking) => (
              <Box component="tr" key={booking.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { border: 0 } }}>
                <Box component="td" sx={{ p: 2, fontWeight: 500 }}>{booking.reference}</Box>
                <Box component="td" sx={{ p: 2 }}>{booking.customerName}</Box>
                <Box component="td" sx={{ p: 2, color: 'text.secondary' }}>{booking.movieTitle}</Box>
                <Box component="td" sx={{ p: 2, fontWeight: 600 }}>{formatCurrency(booking.amount)}</Box>
                <Box component="td" sx={{ p: 2 }}>
                  <Chip 
                    label={booking.status} 
                    size="small" 
                    color={getStatusColor(booking.status)}
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </AppCard>
  );
});
