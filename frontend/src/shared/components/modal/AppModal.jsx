import React from 'react';
import PropTypes from 'prop-types';
import { Dialog as MuiDialog, DialogTitle, DialogContent, IconButton } from '@mui/material';

/**
 * AppModal
 * 
 * Used for arbitrary page-like content (e.g. Booking Flow, Seat Map).
 * Contains a close button and fills more space than a standard dialog.
 */
const AppModal = ({ open, onClose, title, children, maxWidth, fullScreen, ...props }) => {
  return (
    <MuiDialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
      fullScreen={fullScreen}
      {...props}
    >
      {title && (
        <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {title}
          {onClose ? (
            <IconButton
              aria-label="close"
              onClick={onClose}
              sx={{
                color: (theme) => theme.palette.grey[500],
              }}
            >
              <span aria-hidden="true">&times;</span>
            </IconButton>
          ) : null}
        </DialogTitle>
      )}
      <DialogContent dividers>
        {children}
      </DialogContent>
    </MuiDialog>
  );
};

AppModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func,
  title: PropTypes.node,
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl', false]),
  fullScreen: PropTypes.bool,
};

AppModal.defaultProps = {
  onClose: null,
  title: null,
  maxWidth: 'md',
  fullScreen: false,
};

export default AppModal;
