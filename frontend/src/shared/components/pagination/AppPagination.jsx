import React from 'react';
import PropTypes from 'prop-types';
import { Pagination as MuiPagination } from '@mui/material';

/**
 * AppPagination
 * 
 * Reusable pagination component.
 * 
 * @example
 * <AppPagination page={1} count={10} onChange={(e, page) => setPage(page)} />
 */
const AppPagination = ({ page, count, onChange, color, shape, ...props }) => {
  return (
    <MuiPagination
      page={page}
      count={count}
      onChange={onChange}
      color={color}
      shape={shape}
      {...props}
    />
  );
};

AppPagination.propTypes = {
  /** The current page number */
  page: PropTypes.number.isRequired,
  /** The total number of pages */
  count: PropTypes.number.isRequired,
  /** Callback fired when the page is changed */
  onChange: PropTypes.func.isRequired,
  /** The active color */
  color: PropTypes.oneOf(['primary', 'secondary', 'standard']),
  /** The shape of the pagination items */
  shape: PropTypes.oneOf(['circular', 'rounded']),
};

AppPagination.defaultProps = {
  color: 'primary',
  shape: 'rounded',
};

export default AppPagination;
