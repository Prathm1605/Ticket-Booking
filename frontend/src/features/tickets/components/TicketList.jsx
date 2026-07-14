import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import { TicketCard } from './TicketCard';
import { EmptyTickets } from './EmptyTickets';

export const TicketList = ({ tickets, isLoading, category }) => {
  if (isLoading) {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography>Loading tickets...</Typography>
      </Box>
    );
  }

  if (!tickets || tickets.length === 0) {
    return <EmptyTickets category={category} />;
  }

  return (
    <Box sx={{ mt: 2 }}>
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </Box>
  );
};

TicketList.propTypes = {
  tickets: PropTypes.array,
  isLoading: PropTypes.bool,
  category: PropTypes.string,
};
