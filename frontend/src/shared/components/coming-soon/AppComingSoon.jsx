import React from 'react';
import PropTypes from 'prop-types';
import AppEmptyState from '../empty-state/AppEmptyState';

/**
 * AppComingSoon
 * 
 * Reusable placeholder view for unfinished modules.
 * 
 * @example
 * <AppComingSoon />
 */
const AppComingSoon = ({ title, description, ...props }) => {
  return (
    <AppEmptyState
      title={title}
      description={description}
      {...props}
    />
  );
};

AppComingSoon.propTypes = {
  title: PropTypes.node,
  description: PropTypes.node,
};

AppComingSoon.defaultProps = {
  title: 'Coming Soon',
  description: 'We are working hard to bring you this feature. Stay tuned!',
};

export default AppComingSoon;
