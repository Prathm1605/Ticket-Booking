import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import AppTable from '../table/AppTable';
import AppPagination from '../pagination/AppPagination';

/**
 * AppDataGrid
 * 
 * Advanced wrapper for paginated tabular data.
 * Composes AppTable and AppPagination.
 * 
 * @example
 * <AppDataGrid 
 *   columns={columns} 
 *   data={data} 
 *   page={1} 
 *   count={10} 
 *   onChangePage={handlePage} 
 * />
 */
const AppDataGrid = ({ 
  columns, 
  data, 
  page, 
  count, 
  onChangePage, 
  title,
  actions,
  ...props 
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }} {...props}>
      {(title || actions) && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {title && <Typography variant="h6">{title}</Typography>}
          {actions && <Box>{actions}</Box>}
        </Box>
      )}
      <AppTable columns={columns} data={data} />
      {count > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <AppPagination page={page} count={count} onChange={onChangePage} />
        </Box>
      )}
    </Box>
  );
};

AppDataGrid.propTypes = {
  /** Array of column configurations */
  columns: PropTypes.array.isRequired,
  /** Array of data objects */
  data: PropTypes.array.isRequired,
  /** Current page number */
  page: PropTypes.number,
  /** Total number of pages */
  count: PropTypes.number,
  /** Callback fired when page changes */
  onChangePage: PropTypes.func,
  /** Optional title for the grid */
  title: PropTypes.node,
  /** Optional actions (e.g. buttons) to display next to the title */
  actions: PropTypes.node,
};

AppDataGrid.defaultProps = {
  page: 1,
  count: 1,
  onChangePage: () => {},
  title: null,
  actions: null,
};

export default AppDataGrid;
