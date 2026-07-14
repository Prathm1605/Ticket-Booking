import React from 'react';
import PropTypes from 'prop-types';
import { Tooltip as MuiTooltip } from '@mui/material';

/**
 * AppTooltip
 * 
 * Reusable tooltip component wrapping Material UI Tooltip.
 * Standardizes styling, delay, and placement defaults.
 * 
 * @example
 * <AppTooltip title="Delete Item">
 *   <IconButton>
 *     <DeleteIcon />
 *   </IconButton>
 * </AppTooltip>
 */
const AppTooltip = React.forwardRef(({ title, children, placement, enterDelay, ...props }, ref) => {
  return (
    <MuiTooltip 
      ref={ref}
      title={title} 
      placement={placement} 
      enterDelay={enterDelay} 
      arrow
      {...props}
    >
      {/* Tooltip requires its child to accept a ref, wrapping in a span ensures this if children are custom components without forwardRef */}
      {React.isValidElement(children) ? children : <span>{children}</span>}
    </MuiTooltip>
  );
});

AppTooltip.displayName = 'AppTooltip';

AppTooltip.propTypes = {
  /** Tooltip title */
  title: PropTypes.node.isRequired,
  /** Content to wrap with the tooltip */
  children: PropTypes.node.isRequired,
  /** Tooltip placement */
  placement: PropTypes.oneOf([
    'bottom-end', 'bottom-start', 'bottom', 'left-end', 'left-start', 'left',
    'right-end', 'right-start', 'right', 'top-end', 'top-start', 'top'
  ]),
  /** Delay before tooltip appears */
  enterDelay: PropTypes.number,
};

AppTooltip.defaultProps = {
  placement: 'top',
  enterDelay: 300,
};

export default AppTooltip;
