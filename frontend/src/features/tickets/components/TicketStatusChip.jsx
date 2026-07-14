import React from 'react';
import PropTypes from 'prop-types';
import { Chip } from '@mui/material';
import { TICKET_STATUS } from '../constants/ticket.constants';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import HistoryIcon from '@mui/icons-material/History';
import InfoIcon from '@mui/icons-material/Info';

export const TicketStatusChip = ({ status, ...props }) => {
  let color = 'default';
  let icon = <InfoIcon />;

  switch (status) {
    case TICKET_STATUS.CONFIRMED:
      color = 'success';
      icon = <CheckCircleIcon />;
      break;
    case TICKET_STATUS.CANCELLED:
      color = 'error';
      icon = <CancelIcon />;
      break;
    case TICKET_STATUS.EXPIRED:
      color = 'default';
      icon = <HistoryIcon />;
      break;
    case TICKET_STATUS.USED:
      color = 'secondary';
      icon = <CheckCircleIcon />;
      break;
    default:
      break;
  }

  return (
    <Chip 
      label={status} 
      color={color} 
      icon={icon} 
      size="small" 
      sx={{ fontWeight: 'bold' }} 
      {...props} 
    />
  );
};

TicketStatusChip.propTypes = {
  status: PropTypes.string.isRequired,
};
