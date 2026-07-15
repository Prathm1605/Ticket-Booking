import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import EventIcon from '@mui/icons-material/Event';
import PercentIcon from '@mui/icons-material/Percent';
import { AppCard } from '../../../shared/components';
import { formatCurrency } from '../../../shared/utils/formatters';

const KpiCard = ({ title, value, icon, change, isCurrency }) => {
  const isPositive = change >= 0;
  
  return (
    <AppCard sx={{ p: 3, height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Box 
          sx={{ 
            p: 1.5, 
            borderRadius: 2, 
            bgcolor: 'primary.light', 
            color: 'primary.main',
            display: 'flex'
          }}
        >
          {icon}
        </Box>
        {change !== undefined && change !== null && (
          <Box sx={{ display: 'flex', alignItems: 'center', color: isPositive ? 'success.main' : 'error.main' }}>
            {isPositive ? <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} /> : <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} />}
            <Typography variant="body2" fontWeight={600}>
              {Math.abs(change)}%
            </Typography>
          </Box>
        )}
      </Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
        {isCurrency ? formatCurrency(value || 0) : (value || 0)}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    </AppCard>
  );
};

export const KpiCards = ({ kpis }) => {
  if (!kpis) return null;

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard 
          title="Total Revenue" 
          value={kpis.totalRevenue} 
          icon={<AttachMoneyIcon />} 
          change={kpis.revenueChange}
          isCurrency
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard 
          title="Total Bookings" 
          value={kpis.totalBookings} 
          icon={<ConfirmationNumberIcon />} 
          change={kpis.bookingsChange}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard 
          title="Published Events" 
          value={kpis.publishedEvents} 
          icon={<EventIcon />} 
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <KpiCard 
          title="Average Occupancy" 
          value={kpis.averageOccupancy !== undefined ? `${kpis.averageOccupancy}%` : null} 
          icon={<PercentIcon />} 
        />
      </Grid>
    </Grid>
  );
};
