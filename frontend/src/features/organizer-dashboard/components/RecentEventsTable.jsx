import React from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import { AppCard } from '../../../shared/components';
import { formatCurrency } from '../../../shared/utils/formatters';

export const RecentEventsTable = ({ events }) => {
  if (!events || events.length === 0) {
    return (
      <AppCard sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Top Performing Events
        </Typography>
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">No events found.</Typography>
        </Box>
      </AppCard>
    );
  }

  return (
    <AppCard sx={{ p: 0, overflow: 'hidden' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>
          Top Performing Events
        </Typography>
        <Button size="small">View All</Button>
      </Box>
      
      <Box sx={{ overflowX: 'auto' }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <Box component="thead" sx={{ bgcolor: 'action.hover' }}>
            <tr>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Event</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600 }}>Status</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600, textAlign: 'right' }}>Bookings</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600, textAlign: 'right' }}>Revenue</Box>
              <Box component="th" sx={{ p: 2, typography: 'subtitle2', color: 'text.secondary', fontWeight: 600, textAlign: 'right' }}>Occupancy</Box>
            </tr>
          </Box>
          <Box component="tbody">
            {events.slice(0, 5).map((event) => (
              <Box component="tr" key={event.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { border: 0 } }}>
                <Box component="td" sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box component="img" src={event.posterUrl} alt={event.title} width={40} height={40} sx={{ borderRadius: 1, objectFit: 'cover' }} />
                    <Box>
                      <Typography variant="body2" fontWeight={600}>{event.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{event.venueName}</Typography>
                    </Box>
                  </Box>
                </Box>
                <Box component="td" sx={{ p: 2 }}>
                  <Chip 
                    label={event.status || 'PUBLISHED'} 
                    size="small" 
                    color={event.status === 'DRAFT' ? 'default' : 'primary'} 
                    variant={event.status === 'DRAFT' ? 'outlined' : 'filled'}
                  />
                </Box>
                <Box component="td" sx={{ p: 2, textAlign: 'right', typography: 'body2' }}>{event.bookingsCount}</Box>
                <Box component="td" sx={{ p: 2, textAlign: 'right', typography: 'body2', fontWeight: 600 }}>
                  {formatCurrency(event.revenue)}
                </Box>
                <Box component="td" sx={{ p: 2, textAlign: 'right', typography: 'body2' }}>
                  {event.occupancy}%
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </AppCard>
  );
};
