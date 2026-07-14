import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardContent, CardMedia, Typography, Box, Divider, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { TicketStatusChip } from './TicketStatusChip';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export const TicketCard = ({ ticket }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ display: 'flex', mb: 2, borderRadius: 2, overflow: 'hidden', boxShadow: 2 }}>
      {ticket.event.posterUrl && (
        <CardMedia
          component="img"
          sx={{ width: 150, display: { xs: 'none', sm: 'block' } }}
          image={ticket.event.posterUrl}
          alt={ticket.event.name}
        />
      )}
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Typography component="div" variant="h6" fontWeight="bold">
              {ticket.event.name}
            </Typography>
            <TicketStatusChip status={ticket.status} />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, color: 'text.secondary' }}>
            <CalendarMonthIcon sx={{ fontSize: 18, mr: 0.5 }} />
            <Typography variant="body2">{ticket.show.date} at {ticket.show.time}</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5, color: 'text.secondary' }}>
            <LocationOnIcon sx={{ fontSize: 18, mr: 0.5 }} />
            <Typography variant="body2">{ticket.venue.name}, {ticket.venue.city}</Typography>
          </Box>

          <Divider sx={{ my: 1.5, borderStyle: 'dashed' }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Seats</Typography>
              <Typography variant="body2" fontWeight="bold">{ticket.seatCount} Ticket(s)</Typography>
            </Box>
            <Button 
              variant="outlined" 
              size="small" 
              onClick={() => navigate(`/customer/tickets/${ticket.id}`)}
            >
              View Ticket
            </Button>
          </Box>
        </CardContent>
      </Box>
    </Card>
  );
};

TicketCard.propTypes = {
  ticket: PropTypes.shape({
    id: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    seatCount: PropTypes.number.isRequired,
    event: PropTypes.shape({
      name: PropTypes.string.isRequired,
      posterUrl: PropTypes.string,
    }).isRequired,
    show: PropTypes.shape({
      date: PropTypes.string.isRequired,
      time: PropTypes.string.isRequired,
    }).isRequired,
    venue: PropTypes.shape({
      name: PropTypes.string.isRequired,
      city: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};
