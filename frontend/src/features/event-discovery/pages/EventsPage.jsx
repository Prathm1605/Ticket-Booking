import React from 'react';
import { Container, Box, Typography, Divider } from '@mui/material';
import { useEventFilters } from '../hooks/useEventFilters';
import { useEvents } from '../hooks/useEvents';
import { EventFilters } from '../components/EventFilters';
import { EventSearch } from '../components/EventSearch';
import { EventGrid } from '../components/EventGrid';
import { PaginationBar } from '../components/PaginationBar';

const EventsPage = () => {
  const { filters, setFilter, clearFilters } = useEventFilters();
  const { data: eventsData, isLoading } = useEvents(filters);

  // Derive if we have active filters to show appropriate empty states
  const hasActiveFilters = Boolean(
    filters.search || filters.genre || filters.language || filters.certificate
  );

  return (
    <Box>
      {/* SEO Placeholder: <title>Ticket Booking | Browse Events</title> <meta name="description" content="..." /> */}
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" fontWeight={800} gutterBottom>
          Browse Events
        </Typography>
        
        <Box sx={{ mb: 4, maxWidth: 600 }}>
          <EventSearch 
            initialValue={filters.search} 
            onSearch={(value) => setFilter('search', value)} 
          />
        </Box>

        <EventFilters 
          filters={filters} 
          onFilterChange={setFilter} 
        />
        
        <Divider sx={{ mb: 4 }} />

        <EventGrid 
          events={eventsData?.data?.events} 
          isLoading={isLoading} 
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />

        {!isLoading && eventsData?.data?.totalPages > 1 && (
          <PaginationBar 
            totalPages={eventsData.data.totalPages}
            currentPage={filters.page}
            onPageChange={(page) => setFilter('page', page.toString())}
            totalItems={eventsData.data.totalResults}
            itemsPerPage={filters.limit}
          />
        )}
      </Container>
    </Box>
  );
};

export default EventsPage;
