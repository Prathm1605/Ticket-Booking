import React, { useMemo } from 'react';
import { Container, Grid } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import { useOrganizerDashboard } from '../hooks/useOrganizerDashboard';
import { useRevenueReport, useBookingReport } from '../hooks/useReports';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

import { DashboardHeader } from '../components/DashboardHeader';
import { KpiCards } from '../components/KpiCards';
import { RevenueChart } from '../components/RevenueChart';
import { BookingsChart } from '../components/BookingsChart';
import { RecentBookingsTable } from '../components/RecentBookingsTable';
import { RecentEventsTable } from '../components/RecentEventsTable';
import { QuickActions } from '../components/QuickActions';
import { DashboardSkeleton } from '../components/DashboardSkeleton';
import { DashboardError } from '../components/DashboardError';
import { EmptyDashboard } from '../components/EmptyDashboard';

const OrganizerDashboardPage = () => {
  const queryClient = useQueryClient();

  // Primary Data source
  const { 
    data: dashboard, 
    isLoading: isDashboardLoading, 
    isError, 
    error,
    isFetching,
    dataUpdatedAt
  } = useOrganizerDashboard();

  // We only fetch these if the dashboard API does not already include chart data
  const { data: revenueData, isLoading: isRevenueLoading } = useRevenueReport(
    {}, 
    { enabled: !!dashboard && !dashboard.revenueData }
  );
  
  const { data: bookingsData, isLoading: isBookingsLoading } = useBookingReport(
    {}, 
    { enabled: !!dashboard && !dashboard.bookingsData }
  );

  const isLoading = isDashboardLoading || (isRevenueLoading && !dashboard?.revenueData) || (isBookingsLoading && !dashboard?.bookingsData);

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ORGANIZER_DASHBOARD] });
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.REVENUE_REPORT] });
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKING_REPORT] });
  };

  const hasData = useMemo(() => {
    if (!dashboard) return false;
    return dashboard.kpis.publishedEvents > 0 || dashboard.kpis.totalBookings > 0;
  }, [dashboard]);

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <DashboardSkeleton />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <DashboardError error={error} onRetry={handleRefresh} />
      </Container>
    );
  }

  if (!hasData) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <DashboardHeader onRefresh={handleRefresh} isFetching={isFetching} lastRefreshed={new Date(dataUpdatedAt)} />
        <EmptyDashboard />
      </Container>
    );
  }

  const finalRevenueData = dashboard.revenueData || revenueData || [];
  const finalBookingsData = dashboard.bookingsData || bookingsData || [];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <DashboardHeader 
        onRefresh={handleRefresh} 
        isFetching={isFetching} 
        lastRefreshed={new Date(dataUpdatedAt)} 
      />

      <KpiCards kpis={dashboard.kpis} />

      <Grid container spacing={3} sx={{ mt: 1, mb: 4 }}>
        <Grid item xs={12} md={8}>
          <RevenueChart data={finalRevenueData} />
        </Grid>
        <Grid item xs={12} md={4}>
          <BookingsChart data={finalBookingsData} />
        </Grid>
      </Grid>

      <QuickActions />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={7}>
          <RecentEventsTable events={dashboard.topEvents} />
        </Grid>
        <Grid item xs={12} lg={5}>
          <RecentBookingsTable bookings={dashboard.recentBookings} />
        </Grid>
      </Grid>
      
    </Container>
  );
};

export default OrganizerDashboardPage;
