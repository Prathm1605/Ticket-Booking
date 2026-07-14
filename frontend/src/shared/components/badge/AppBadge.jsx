import React from 'react';
import PropTypes from 'prop-types';
import { Badge as MuiBadge } from '@mui/material';

/**
 * AppBadge
 * 
 * Reusable badge component.
 * 
 * @example
 * <AppBadge badgeContent={4} color="primary">
 *   <Icon />
 * </AppBadge>
 */
const AppBadge = ({ children, badgeContent, color, ...props }) => {
  return (
    <MuiBadge badgeContent={badgeContent} color={color} {...props}>
      {children}
    </MuiBadge>
  );
};

AppBadge.propTypes = {
  children: PropTypes.node.isRequired,
  badgeContent: PropTypes.node,
  color: PropTypes.oneOf(['primary', 'secondary', 'error', 'info', 'success', 'warning', 'default']),
};

AppBadge.defaultProps = {
  badgeContent: null,
  color: 'primary',
};

export default AppBadge;
