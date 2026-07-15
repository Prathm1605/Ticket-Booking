import React from 'react';
import { Box, Typography, Chip, Button } from '@mui/material';
import { AppCard } from '../../../shared/components';
import { formatCurrency, formatDate } from '../../../shared/utils/formatters';

export const RecentBookingsTable = ({ bookings }) => {
  if (!bookings || bookings.length === 0) {
    return (
      <AppCard sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Recent Bookings
        </Typography>
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">No recent bookings found.</Typography>
        </Box>
      </AppCard>
    );
  }

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED': return 'success';
      case 'PENDING': return 'warning';
      case 'CANCELLED': return 'error';
      default: return 'default';
    }
  };

  return (
    <AppCard sx={{ p: 0, overflow: 'hidden' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>
          Recent Bookings
        </Typography>
        <Button size="small">View All</Button>
      </Box>
      
      <Box sx={{ overflowX: 'auto' }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <Box component="thead" sx={{ bgcolor: 'action.hover' }}>
            <tr>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Reference</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Customer</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Event</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Seats</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Status</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600, textAlign: 'right' }}>Amount</Box>
            </tr>
          </Box>
          <Box component="tbody">
            {bookings.slice(0, 5).map((booking) => (
              <Box component="tr" key={booking.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { border: 0 } }}>
                <Box component="td" sx={{ p: 2 }}>
                  <Typography variant="body2" fontWeight={600}>{booking.reference}</Typography>
                  <Typography variant="caption" color="text.secondary">{formatDate(booking.date)}</Typography>
                </Box>
                <Box component="td" sx={{ p: 2, typography: 'body2' }}>{booking.customerName}</Box>
                <Box component="td" sx={{ p: 2, typography: 'body2' }}>{booking.eventTitle}</Box>
                <Box component="td" sx={{ p: 2, typography: 'body2' }}>{booking.seats}</Box>
                <Box component="td" sx={{ p: 2 }}>
                  <Chip label={booking.status} size="small" color={getStatusColor(booking.status)} />
                </Box>
                <Box component="td" sx={{ p: 2, textAlign: 'right', typography: 'body2', fontWeight: 600 }}>
                  {formatCurrency(booking.amount)}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </AppCard>
  );
};
