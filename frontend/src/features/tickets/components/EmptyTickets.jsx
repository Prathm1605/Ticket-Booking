import React from 'react';
import PropTypes from 'prop-types';
import { AppEmptyState } from '../../../shared/components';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

export const EmptyTickets = ({ category }) => {
  let title = 'No Tickets Found';
  let description = "You don't have any tickets that match this criteria.";

  switch (category?.toUpperCase()) {
    case 'UPCOMING':
      title = 'No Upcoming Events';
      description = "You don't have any upcoming events. Explore our shows and book your next experience!";
      break;
    case 'TODAY':
      title = 'No Events Today';
      description = "You don't have any events scheduled for today.";
      break;
    case 'PAST':
      title = 'No Past Events';
      description = "You haven't attended any events yet.";
      break;
    case 'CANCELLED':
      title = 'No Cancelled Tickets';
      description = "You don't have any cancelled tickets.";
      break;
    default:
      break;
  }

  return (
    <AppEmptyState
      icon={<ConfirmationNumberIcon sx={{ fontSize: 64, color: 'text.secondary' }} />}
      title={title}
      description={description}
    />
  );
};

EmptyTickets.propTypes = {
  category: PropTypes.string,
};
