import React from 'react';
import PropTypes from 'prop-types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper 
} from '@mui/material';

/**
 * AppTable
 * 
 * Reusable table component wrapping Material UI Table.
 * Provides a standard structure for simple tabular data.
 * 
 * @example
 * <AppTable columns={[{ id: 'name', label: 'Name' }]} data={[{ id: 1, name: 'John' }]} />
 */
const AppTable = ({ columns, data, ...props }) => {
  return (
    <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }} {...props}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell 
                key={column.id} 
                align={column.align || 'left'}
                style={{ minWidth: column.minWidth }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow hover role="checkbox" tabIndex={-1} key={row.id || rowIndex}>
              {columns.map((column) => {
                const value = row[column.id];
                return (
                  <TableCell key={column.id} align={column.align || 'left'}>
                    {column.format ? column.format(value, row) : value}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} align="center">
                No records found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

AppTable.propTypes = {
  /** Array of column configurations */
  columns: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.node.isRequired,
    minWidth: PropTypes.number,
    align: PropTypes.oneOf(['right', 'left', 'center']),
    format: PropTypes.func,
  })).isRequired,
  /** Array of data objects */
  data: PropTypes.array.isRequired,
};

export default AppTable;
