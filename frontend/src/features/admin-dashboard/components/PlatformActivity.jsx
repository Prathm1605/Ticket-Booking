import React, { memo } from 'react';
import { Box, Typography } from '@mui/material';
import { AppCard } from '../../../shared/components';
import { formatDate } from '../../../shared/utils/formatters';

export const PlatformActivity = memo(({ activityLogs }) => {
  if (!activityLogs || activityLogs.length === 0) return null;

  return (
    <AppCard sx={{ p: 0, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" fontWeight={600}>Platform Activity</Typography>
      </Box>
      
      <Box sx={{ p: 3, overflowY: 'auto', flexGrow: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {activityLogs.map((log) => (
            <Box key={log.id} sx={{ display: 'flex', gap: 2, position: 'relative' }}>
              <Box sx={{ 
                width: 2, 
                bgcolor: 'divider', 
                position: 'absolute', 
                left: 11, 
                top: 24, 
                bottom: -16,
                display: log === activityLogs[activityLogs.length - 1] ? 'none' : 'block'
              }} />
              <Box sx={{ 
                width: 24, 
                height: 24, 
                borderRadius: '50%', 
                bgcolor: 'primary.light', 
                color: 'primary.main',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0,
                zIndex: 1
              }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'currentColor' }} />
              </Box>
              <Box sx={{ pb: 2 }}>
                <Typography variant="body2" fontWeight={600}>{log.action}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {log.description}
                </Typography>
                <Typography variant="caption" color="text.disabled">
                  {formatDate(log.timestamp)}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </AppCard>
  );
});
