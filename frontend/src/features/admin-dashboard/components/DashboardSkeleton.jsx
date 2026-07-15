import React from 'react';
import { Box, Grid } from '@mui/material';
import { AppSkeleton } from '../../../shared/components';

export const DashboardSkeleton = () => {
  return (
    <Box>
      {/* Header Skeleton */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <AppSkeleton width={300} height={40} sx={{ mb: 1 }} />
          <AppSkeleton width={200} height={20} />
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <AppSkeleton variant="circular" width={40} height={40} />
          <AppSkeleton variant="circular" width={40} height={40} />
        </Box>
      </Box>

      {/* KPIs Skeleton */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={item}>
            <AppSkeleton variant="rectangular" height={140} sx={{ borderRadius: 2 }} />
          </Grid>
        ))}
      </Grid>

      {/* Charts Skeleton */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={8}>
          <AppSkeleton variant="rectangular" height={400} sx={{ borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <AppSkeleton variant="rectangular" height={400} sx={{ borderRadius: 2 }} />
        </Grid>
      </Grid>

      {/* Tables Skeleton */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <AppSkeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <AppSkeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
        </Grid>
      </Grid>
    </Box>
  );
};
