import React from 'react';
import PropTypes from 'prop-types';
import { Box, Button, CircularProgress } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DownloadIcon from '@mui/icons-material/Download';
import { useGoogleCalendar, useICSDownload } from '../hooks/useTickets';
import toast from 'react-hot-toast';

export const CalendarActions = ({ bookingId }) => {
  const { data: googleUrl, isLoading: isLoadingGoogle } = useGoogleCalendar(bookingId);
  const { mutateAsync: downloadICS, isPending: isDownloading } = useICSDownload();

  const handleDownloadICS = async () => {
    try {
      await downloadICS(bookingId);
      toast.success('Calendar file downloaded successfully');
    } catch {
      toast.error('Failed to download calendar file');
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 2 }}>
      <Button
        variant="outlined"
        color="primary"
        startIcon={isLoadingGoogle ? <CircularProgress size={20} /> : <CalendarMonthIcon />}
        href={googleUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        disabled={!googleUrl || isLoadingGoogle}
      >
        Google Calendar
      </Button>

      <Button
        variant="outlined"
        color="secondary"
        startIcon={isDownloading ? <CircularProgress size={20} /> : <DownloadIcon />}
        onClick={handleDownloadICS}
        disabled={isDownloading}
      >
        Download ICS
      </Button>
    </Box>
  );
};

CalendarActions.propTypes = {
  bookingId: PropTypes.string.isRequired,
};
