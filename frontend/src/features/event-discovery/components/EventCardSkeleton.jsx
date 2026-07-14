import React from 'react';
import { Card, CardContent, Skeleton, Box } from '@mui/material';

export const EventCardSkeleton = () => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 2 }}>
      {/* Image Skeleton */}
      <Skeleton variant="rectangular" height={240} animation="wave" />
      
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        {/* Title Skeleton */}
        <Skeleton variant="text" height={32} width="80%" animation="wave" sx={{ mb: 1 }} />
        
        {/* Meta tags Skeleton */}
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Skeleton variant="rounded" width={60} height={24} animation="wave" />
          <Skeleton variant="rounded" width={50} height={24} animation="wave" />
        </Box>

        {/* Info Skeleton */}
        <Skeleton variant="text" width="60%" animation="wave" sx={{ mb: 0.5 }} />
        <Skeleton variant="text" width="40%" animation="wave" sx={{ mb: 2 }} />

        {/* Price & Action Skeleton */}
        <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Box>
            <Skeleton variant="text" width={40} height={20} animation="wave" />
            <Skeleton variant="text" width={80} height={32} animation="wave" />
          </Box>
          <Skeleton variant="rounded" width={100} height={36} animation="wave" />
        </Box>
      </CardContent>
    </Card>
  );
};
