import React from 'react';
import PropTypes from 'prop-types';
import { Skeleton as MuiSkeleton } from '@mui/material';

/**
 * AppSkeleton
 * 
 * Reusable skeleton placeholder.
 * 
 * @example
 * <AppSkeleton variant="rectangular" width={210} height={118} />
 */
const AppSkeleton = (props) => {
  return <MuiSkeleton {...props} />;
};

AppSkeleton.propTypes = {
  /** The type of content that will be rendered */
  variant: PropTypes.oneOf(['text', 'rectangular', 'rounded', 'circular']),
  /** Width of the skeleton */
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** Height of the skeleton */
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

AppSkeleton.defaultProps = {
  variant: 'text',
};

export default AppSkeleton;
