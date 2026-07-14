import React from 'react';
import PropTypes from 'prop-types';
import AppEmptyState from '../empty-state/AppEmptyState';

/**
 * AppNotFound
 * 
 * Reusable view for missing resources (e.g. Event not found).
 * 
 * @example
 * <AppNotFound title="Event Not Found" description="The event you are looking for does not exist." />
 */
const AppNotFound = ({ title, description, action, ...props }) => {
  return (
    <AppEmptyState
      title={title}
      description={description}
      action={action}
      {...props}
    />
  );
};

AppNotFound.propTypes = {
  title: PropTypes.node,
  description: PropTypes.node,
  action: PropTypes.node,
};

AppNotFound.defaultProps = {
  title: 'Not Found',
  description: 'The resource you are looking for could not be found.',
  action: null,
};

export default AppNotFound;
