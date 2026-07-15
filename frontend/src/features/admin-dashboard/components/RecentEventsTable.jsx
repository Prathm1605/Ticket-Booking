import React, { memo } from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import { AppCard } from '../../../shared/components';

export const RecentEventsTable = memo(({ events }) => {
  if (!events || events.length === 0) {
    return (
      <AppCard sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No recent events found</Typography>
      </AppCard>
    );
  }

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PUBLISHED': return 'success';
      case 'DRAFT': return 'default';
      case 'CANCELLED': return 'error';
      case 'COMPLETED': return 'info';
      default: return 'primary';
    }
  };

  return (
    <AppCard sx={{ p: 0, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>Recent Events</Typography>
        <Button size="small" variant="text">View All</Button>
      </Box>
      <Box sx={{ overflowX: 'auto', flexGrow: 1 }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <Box component="thead" sx={{ bgcolor: 'background.default' }}>
            <Box component="tr">
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Event</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Organizer</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Venue</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Status</Box>
            </Box>
          </Box>
          <Box component="tbody">
            {events.slice(0, 5).map((event) => (
              <Box component="tr" key={event.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { border: 0 } }}>
                <Box component="td" sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {event.posterUrl ? (
                      <Box component="img" src={event.posterUrl} alt={event.title} width={40} height={40} sx={{ borderRadius: 1, objectFit: 'cover' }} />
                    ) : (
                      <Box sx={{ width: 40, height: 40, borderRadius: 1, bgcolor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="caption" color="text.secondary">No Img</Typography>
                      </Box>
                    )}
                    <Typography variant="body2" fontWeight={600}>{event.title}</Typography>
                  </Box>
                </Box>
                <Box component="td" sx={{ p: 2 }}>{event.organizerName}</Box>
                <Box component="td" sx={{ p: 2, color: 'text.secondary' }}>{event.venueName}</Box>
                <Box component="td" sx={{ p: 2 }}>
                  <Chip 
                    label={event.status} 
                    size="small" 
                    color={getStatusColor(event.status)}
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
