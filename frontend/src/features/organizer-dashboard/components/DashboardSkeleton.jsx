import React from 'react';
import { Box, Grid, Skeleton } from '@mui/material';
import { AppCard } from '../../../shared/components';

export const DashboardSkeleton = () => {
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Skeleton variant="text" width={250} height={40} />
          <Skeleton variant="text" width={300} height={20} />
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="circular" width={40} height={40} />
        </Box>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[1, 2, 3, 4].map((i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <AppCard sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Skeleton variant="circular" width={40} height={40} />
                <Skeleton variant="text" width={60} />
              </Box>
              <Skeleton variant="text" width="80%" height={40} />
              <Skeleton variant="text" width="60%" />
            </AppCard>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <AppCard sx={{ p: 3, height: 400 }}>
            <Skeleton variant="text" width={200} height={32} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 1 }} />
          </AppCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <AppCard sx={{ p: 3, height: 400 }}>
            <Skeleton variant="text" width={150} height={32} sx={{ mb: 3 }} />
            <Skeleton variant="circular" width={250} height={250} sx={{ mx: 'auto' }} />
          </AppCard>
        </Grid>
      </Grid>

      {/* Tables */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <AppCard sx={{ p: 3 }}>
            <Skeleton variant="text" width={200} height={32} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 1 }} />
          </AppCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <AppCard sx={{ p: 3 }}>
            <Skeleton variant="text" width={150} height={32} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 1 }} />
          </AppCard>
        </Grid>
      </Grid>
    </Box>
  );
};
