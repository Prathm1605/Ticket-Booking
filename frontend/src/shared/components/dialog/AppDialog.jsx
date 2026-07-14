import React from 'react';
import PropTypes from 'prop-types';
import { Dialog as MuiDialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';

/**
 * AppDialog
 * 
 * Reusable dialog component wrapping Material UI Dialog.
 * Used for standard popups, alerts, and confirmations.
 */
const AppDialog = ({ open, onClose, title, children, actions, maxWidth, fullWidth, ...props }) => {
  return (
    <MuiDialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      {...props}
    >
      {title && (
        <DialogTitle sx={{ m: 0, p: 2 }}>
          {title}
        </DialogTitle>
      )}
      <DialogContent dividers>
        {children}
      </DialogContent>
      {actions && (
        <DialogActions sx={{ p: 2 }}>
          {actions}
        </DialogActions>
      )}
    </MuiDialog>
  );
};

AppDialog.propTypes = {
  /** If true, the dialog is open */
  open: PropTypes.bool.isRequired,
  /** Callback fired when the component requests to be closed */
  onClose: PropTypes.func.isRequired,
  /** Title of the dialog */
  title: PropTypes.node,
  /** Content of the dialog */
  children: PropTypes.node.isRequired,
  /** Actions rendered at the bottom of the dialog */
  actions: PropTypes.node,
  /** Determine the max-width of the dialog */
  maxWidth: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl', false]),
  /** If true, the dialog stretches to maxWidth */
  fullWidth: PropTypes.bool,
};

AppDialog.defaultProps = {
  title: null,
  actions: null,
  maxWidth: 'sm',
  fullWidth: true,
};

export default AppDialog;
