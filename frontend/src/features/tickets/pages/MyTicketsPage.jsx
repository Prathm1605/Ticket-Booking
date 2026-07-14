import React, { useState, useCallback } from 'react';
import { Container, Typography } from '@mui/material';
import { TicketFilters } from '../components/TicketFilters';
import { TicketList } from '../components/TicketList';
import { useTickets } from '../hooks/useTickets';
import { AppPagination } from '../../../shared/components';

const MyTicketsPage = () => {
  const [filters, setFilters] = useState({ category: 'UPCOMING', search: '', page: 1, limit: 10 });

  const { data, isLoading } = useTickets(filters);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const totalPages = data?.total ? Math.ceil(data.total / filters.limit) : 1;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom>
        My Tickets
      </Typography>

      <TicketFilters onFilterChange={handleFilterChange} />

      <TicketList 
        tickets={data?.items} 
        isLoading={isLoading} 
        category={filters.category} 
      />

      {totalPages > 1 && (
        <AppPagination 
          currentPage={filters.page} 
          totalPages={totalPages} 
          onPageChange={handlePageChange} 
          sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}
        />
      )}
    </Container>
  );
};

export default MyTicketsPage;
