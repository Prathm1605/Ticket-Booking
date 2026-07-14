import React from 'react';
import PropTypes from 'prop-types';
import { Paper, Box } from '@mui/material';

export const TicketLayout = ({ children }) => {
  return (
    <Paper 
      elevation={3}
      sx={{ 
        maxWidth: 600, 
        mx: 'auto', 
        borderRadius: 4, 
        overflow: 'hidden',
        position: 'relative',
        bgcolor: 'background.paper',
        // Optional: Add some ticket-like visual styling here (e.g. dashed borders or cutouts)
        '&::before, &::after': {
          content: '""',
          position: 'absolute',
          top: '50%',
          width: 30,
          height: 30,
          bgcolor: 'background.default',
          borderRadius: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1,
        },
        '&::before': {
          left: -15,
          boxShadow: 'inset -3px 0 5px rgba(0,0,0,0.05)',
        },
        '&::after': {
          right: -15,
          boxShadow: 'inset 3px 0 5px rgba(0,0,0,0.05)',
        }
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        {children}
      </Box>
    </Paper>
  );
};

TicketLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
