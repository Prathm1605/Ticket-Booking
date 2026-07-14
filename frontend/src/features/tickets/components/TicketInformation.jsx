import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider, Grid } from '@mui/material';

export const TicketInformation = ({ ticket }) => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={800} gutterBottom>
        {ticket.event.name}
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1, mb: 2 }}>
        <Grid item xs={6}>
          <Typography variant="body2" color="text.secondary">Date & Time</Typography>
          <Typography variant="body1" fontWeight={600}>{ticket.show.date}</Typography>
          <Typography variant="body2">{ticket.show.time}</Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="body2" color="text.secondary">Venue</Typography>
          <Typography variant="body1" fontWeight={600}>{ticket.venue.name}</Typography>
          <Typography variant="body2">{ticket.show.hall}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

      <Typography variant="subtitle2" color="text.secondary" gutterBottom>Seats</Typography>
      {ticket.seats.map((seatGroup, index) => (
        <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body1" fontWeight={600}>{seatGroup.labels}</Typography>
          <Typography variant="body2">{seatGroup.category}</Typography>
        </Box>
      ))}

      <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="caption" color="text.secondary">Booking Reference</Typography>
          <Typography variant="body2" fontWeight={600}>{ticket.reference}</Typography>
        </Box>
        <Box textAlign="right">
          <Typography variant="caption" color="text.secondary">Total Amount</Typography>
          <Typography variant="body2" fontWeight={600}>${ticket.amount}</Typography>
        </Box>
      </Box>
    </Box>
  );
};

TicketInformation.propTypes = {
  ticket: PropTypes.shape({
    reference: PropTypes.string.isRequired,
    amount: PropTypes.number.isRequired,
    event: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
    venue: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
    show: PropTypes.shape({
      date: PropTypes.string.isRequired,
      time: PropTypes.string.isRequired,
      hall: PropTypes.string.isRequired,
    }).isRequired,
    seats: PropTypes.arrayOf(PropTypes.shape({
      category: PropTypes.string.isRequired,
      labels: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
};
