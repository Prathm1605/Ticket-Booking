import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Skeleton } from '@mui/material';

export const TicketQRCode = ({ qrCodeBase64, status }) => {
  if (!qrCodeBase64) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 2 }}>
        <Skeleton variant="rectangular" width={200} height={200} />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Generating Secure QR Code...
        </Typography>
      </Box>
    );
  }

  // If ticket is not valid for scanning (e.g. Cancelled, Expired), we might want to gray it out
  const opacity = status === 'CONFIRMED' ? 1 : 0.3;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 2, opacity }}>
      <img 
        src={qrCodeBase64} 
        alt="Ticket QR Code" 
        style={{ width: 200, height: 200, objectFit: 'contain' }} 
      />
      {opacity < 1 && (
        <Typography variant="caption" color="error" fontWeight="bold" sx={{ mt: 1 }}>
          NOT VALID FOR ENTRY
        </Typography>
      )}
    </Box>
  );
};

TicketQRCode.propTypes = {
  qrCodeBase64: PropTypes.string,
  status: PropTypes.string.isRequired,
};
