import React from 'react';
import PropTypes from 'prop-types';
import AppEmptyState from '../empty-state/AppEmptyState';

/**
 * AppNoPermission
 * 
 * Reusable view for restricted routes based on RBAC.
 * 
 * @example
 * <AppNoPermission />
 */
const AppNoPermission = ({ title, description, action, ...props }) => {
  return (
    <AppEmptyState
      title={title}
      description={description}
      action={action}
      {...props}
    />
  );
};

AppNoPermission.propTypes = {
  title: PropTypes.node,
  description: PropTypes.node,
  action: PropTypes.node,
};

AppNoPermission.defaultProps = {
  title: 'Access Denied',
  description: 'You do not have permission to view this page.',
  action: null,
};

export default AppNoPermission;
