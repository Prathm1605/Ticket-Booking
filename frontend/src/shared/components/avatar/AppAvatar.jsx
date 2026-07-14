import React from 'react';
import PropTypes from 'prop-types';
import { Avatar as MuiAvatar } from '@mui/material';

/**
 * AppAvatar
 * 
 * Reusable avatar component.
 * 
 * @example
 * <AppAvatar src="/path/to/image.jpg" alt="User Name" />
 */
const AppAvatar = React.forwardRef(({ src, alt, children, ...props }, ref) => {
  return (
    <MuiAvatar ref={ref} src={src} alt={alt} {...props}>
      {children}
    </MuiAvatar>
  );
});

AppAvatar.displayName = 'AppAvatar';

AppAvatar.propTypes = {
  /** The src attribute for the img element */
  src: PropTypes.string,
  /** Used in combination with src or srcSet to provide an alt attribute for the rendered img element */
  alt: PropTypes.string,
  /** Used to render icon or text elements inside the Avatar if src is not set */
  children: PropTypes.node,
};

AppAvatar.defaultProps = {
  src: null,
  alt: '',
  children: null,
};

export default AppAvatar;
