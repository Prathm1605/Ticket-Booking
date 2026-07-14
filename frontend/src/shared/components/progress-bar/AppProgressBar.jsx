import React from 'react';
import PropTypes from 'prop-types';
import { LinearProgress as MuiLinearProgress } from '@mui/material';

/**
 * AppProgressBar
 * 
 * Reusable linear progress bar.
 * 
 * @example
 * <AppProgressBar value={50} variant="determinate" />
 */
const AppProgressBar = (props) => {
  return <MuiLinearProgress {...props} />;
};

AppProgressBar.propTypes = {
  /** The value of the progress indicator for the determinate and buffer variants */
  value: PropTypes.number,
  /** The variant to use */
  variant: PropTypes.oneOf(['determinate', 'indeterminate', 'buffer', 'query']),
  /** The color of the component */
  color: PropTypes.oneOf(['primary', 'secondary', 'error', 'info', 'success', 'warning', 'inherit']),
};

AppProgressBar.defaultProps = {
  variant: 'indeterminate',
  color: 'primary',
};

export default AppProgressBar;
