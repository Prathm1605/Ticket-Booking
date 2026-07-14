import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useHoldContext } from '../context/HoldContext';

export const HoldExpiredDialog = () => {
  const { activeHold, hasValidHold, clearHoldLocally } = useHoldContext();
  const navigate = useNavigate();

  // If there's an activeHold object but it's no longer valid, it means it expired locally.
  const isExpired = activeHold && !hasValidHold;

  const handleClose = () => {
    clearHoldLocally();
    // Redirect back to seat map to start over
    if (activeHold?.showId) {
      navigate(`/shows/${activeHold.showId}/seats`);
    } else {
      navigate(-1);
    }
  };

  return (
    <Dialog open={!!isExpired} onClose={handleClose} disableEscapeKeyDown>
      <DialogTitle>Time Expired</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Your seat hold has expired because the time limit was reached. The seats have been released for others to book.
          Please select your seats again.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="contained" color="primary">
          Start Over
        </Button>
      </DialogActions>
    </Dialog>
  );
};
