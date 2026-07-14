import React from 'react';
import PropTypes from 'prop-types';
import AppDialog from '../dialog/AppDialog';
import AppButton from '../button/AppButton';
import { Typography } from '@mui/material';

/**
 * AppConfirmDialog
 * 
 * Standardized confirmation dialog for destructive or critical actions.
 * 
 * @example
 * <AppConfirmDialog 
 *   open={open} 
 *   title="Delete Event" 
 *   content="Are you sure?" 
 *   onConfirm={handleDelete} 
 *   onCancel={handleClose} 
 * />
 */
const AppConfirmDialog = ({ 
  open, 
  title, 
  content, 
  confirmText, 
  cancelText, 
  onConfirm, 
  onCancel, 
  isConfirming, 
  confirmColor 
}) => {
  return (
    <AppDialog
      open={open}
      onClose={onCancel}
      title={title}
      maxWidth="xs"
      actions={
        <>
          <AppButton onClick={onCancel} disabled={isConfirming} color="inherit">
            {cancelText}
          </AppButton>
          <AppButton 
            onClick={onConfirm} 
            isLoading={isConfirming} 
            color={confirmColor} 
            variant="contained"
          >
            {confirmText}
          </AppButton>
        </>
      }
    >
      {typeof content === 'string' ? (
        <Typography variant="body1">{content}</Typography>
      ) : (
        content
      )}
    </AppDialog>
  );
};

AppConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  content: PropTypes.node.isRequired,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  isConfirming: PropTypes.bool,
  confirmColor: PropTypes.oneOf(['primary', 'secondary', 'error', 'warning', 'info', 'success']),
};

AppConfirmDialog.defaultProps = {
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  isConfirming: false,
  confirmColor: 'primary',
};

export default AppConfirmDialog;
