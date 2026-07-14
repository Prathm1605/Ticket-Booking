import React from 'react';
import PropTypes from 'prop-types';
import { Drawer as MuiDrawer } from '@mui/material';

/**
 * AppDrawer
 * 
 * Reusable drawer component wrapping Material UI Drawer.
 * 
 * @example
 * <AppDrawer anchor="right" open={open} onClose={handleClose}>
 *   Content...
 * </AppDrawer>
 */
const AppDrawer = ({ anchor, open, onClose, children, ...props }) => {
  return (
    <MuiDrawer
      anchor={anchor}
      open={open}
      onClose={onClose}
      {...props}
    >
      {children}
    </MuiDrawer>
  );
};

AppDrawer.propTypes = {
  /** The side from which the drawer will appear */
  anchor: PropTypes.oneOf(['left', 'right', 'top', 'bottom']),
  /** If true, the drawer is open */
  open: PropTypes.bool.isRequired,
  /** Callback fired when the component requests to be closed */
  onClose: PropTypes.func,
  /** The content of the component */
  children: PropTypes.node.isRequired,
};

AppDrawer.defaultProps = {
  anchor: 'right',
  onClose: null,
};

export default AppDrawer;
