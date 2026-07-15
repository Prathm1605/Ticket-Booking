import React, { useMemo } from 'react';
import { Container, Grid, Box } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import { useAdminDashboard } from '../hooks/useAdminDashboard';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

import { DashboardHeader } from '../components/DashboardHeader';
import { KpiCards } from '../components/KpiCards';
import { RevenueChart } from '../components/RevenueChart';
import { BookingChart } from '../components/BookingChart';
import { UserDistributionChart } from '../components/UserDistributionChart';
import { RecentBookingsTable } from '../components/RecentBookingsTable';
import { RecentEventsTable } from '../components/RecentEventsTable';
import { RecentUsersTable } from '../components/RecentUsersTable';
import { QuickActions } from '../components/QuickActions';
import { PlatformActivity } from '../components/PlatformActivity';
import { SystemStatusCard } from '../components/SystemStatusCard';
import { DashboardSkeleton } from '../components/DashboardSkeleton';
import { DashboardError } from '../components/DashboardError';
import { EmptyDashboard } from '../components/EmptyDashboard';

const AdminDashboardPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, error, isFetching, dataUpdatedAt } = useAdminDashboard();

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_DASHBOARD] });
  };

  const lastRefreshed = useMemo(() => {
    return dataUpdatedAt ? new Date(dataUpdatedAt) : null;
  }, [dataUpdatedAt]);

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <DashboardSkeleton />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <DashboardError error={error} onRetry={handleRefresh} />
      </Container>
    );
  }

  if (!data || (!data.kpis?.totalRevenue && !data.kpis?.totalBookings && !data.kpis?.totalEvents)) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <DashboardHeader onRefresh={handleRefresh} isFetching={isFetching} lastRefreshed={lastRefreshed} />
        <EmptyDashboard />
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <DashboardHeader onRefresh={handleRefresh} isFetching={isFetching} lastRefreshed={lastRefreshed} />
      
      <KpiCards kpis={data.kpis} />
      
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={8}>
          <RevenueChart data={data.revenueData} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <SystemStatusCard status={data.systemStatus} />
            </Grid>
            <Grid item xs={12}>
              <BookingChart data={data.bookingsData} />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={6}>
          <RecentBookingsTable bookings={data.recentBookings} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <RecentEventsTable events={data.recentEvents} />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={8}>
          <RecentUsersTable users={data.recentUsers} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <UserDistributionChart data={data.userDistributionData} />
        </Grid>
      </Grid>

      {data.platformActivity && data.platformActivity.length > 0 && (
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <PlatformActivity activityLogs={data.platformActivity} />
          </Grid>
        </Grid>
      )}

      <Box sx={{ mt: 4 }}>
        <QuickActions />
      </Box>
    </Container>
  );
};

export default AdminDashboardPage;
