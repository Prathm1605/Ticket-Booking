import React, { memo } from 'react';
import { Box, Typography, Chip, LinearProgress } from '@mui/material';
import { AppCard } from '../../../shared/components';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';

export const SystemStatusCard = memo(({ status }) => {
  if (!status) return null;

  const isHealthy = status.health === 'OK' || status.health === 'HEALTHY';
  
  return (
    <AppCard sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" fontWeight={600}>System Status</Typography>
        <Chip 
          icon={isHealthy ? <CheckCircleIcon fontSize="small" /> : <WarningIcon fontSize="small" />}
          label={isHealthy ? 'All Systems Operational' : 'Degraded Performance'}
          color={isHealthy ? 'success' : 'warning'}
          size="small"
          variant="outlined"
          sx={{ fontWeight: 600 }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {status.services?.map((service, index) => (
          <Box key={index}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" fontWeight={600}>{service.name}</Typography>
              <Typography variant="caption" color="text.secondary">{service.uptime}% Uptime</Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={service.uptime || 100} 
              color={service.uptime > 95 ? 'success' : 'warning'}
              sx={{ height: 6, borderRadius: 3 }}
            />
          </Box>
        ))}
      </Box>
      
      {status.lastBackup && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 'auto', pt: 2, display: 'block', textAlign: 'right' }}>
          Last backup: {new Date(status.lastBackup).toLocaleString()}
        </Typography>
      )}
    </AppCard>
  );
});
