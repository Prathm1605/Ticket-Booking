import React from 'react';
import { Box, Skeleton, Typography } from '@mui/material';

export const SeatMapSkeleton = () => {
  const rows = [10, 12, 14, 14, 16, 16, 18, 18];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 4, opacity: 0.7 }}>
      <Box sx={{ width: '60%', height: 8, bgcolor: 'divider', borderRadius: '50% 50% 0 0 / 100% 100% 0 0', mb: 4 }} />
      
      {rows.map((seatCount, rIdx) => (
        <Box key={rIdx} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ width: 30, color: 'text.disabled' }}>
            {String.fromCharCode(65 + rIdx)}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {Array.from({ length: seatCount }).map((_, sIdx) => (
              <Skeleton 
                key={sIdx} 
                variant="rounded" 
                width={{ xs: 24, sm: 32 }} 
                height={{ xs: 24, sm: 32 }} 
              />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
};
