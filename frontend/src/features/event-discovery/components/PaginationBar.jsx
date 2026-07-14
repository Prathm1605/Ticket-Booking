import React from 'react';
import PropTypes from 'prop-types';
import { Box, Pagination, Typography } from '@mui/material';

export const PaginationBar = ({ totalPages, currentPage, onPageChange, totalItems = 0, itemsPerPage = 12 }) => {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 4, gap: 2 }}>
      <Pagination 
        count={totalPages} 
        page={currentPage} 
        onChange={(e, page) => onPageChange(page)} 
        color="primary" 
        size="large"
        showFirstButton 
        showLastButton
      />
      {totalItems > 0 && (
        <Typography variant="body2" color="text.secondary">
          Showing {startItem} to {endItem} of {totalItems} results
        </Typography>
      )}
    </Box>
  );
};

PaginationBar.propTypes = {
  totalPages: PropTypes.number.isRequired,
  currentPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  totalItems: PropTypes.number,
  itemsPerPage: PropTypes.number,
};
