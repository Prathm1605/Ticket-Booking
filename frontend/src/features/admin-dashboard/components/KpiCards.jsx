import React, { memo } from 'react';
import { Box, Typography, Grid, useTheme } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import PeopleIcon from '@mui/icons-material/People';
import StoreIcon from '@mui/icons-material/Store';
import EventIcon from '@mui/icons-material/Event';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { AppCard } from '../../../shared/components';
import { formatCurrency } from '../../../shared/utils/formatters';

const KpiCard = memo(({ title, value, icon, change, isCurrency }) => {
  const theme = useTheme();
  
  const formattedValue = isCurrency ? formatCurrency(value) : (value?.toLocaleString() || '0');
  
  const renderTrend = () => {
    if (change === undefined || change === null) return null;
    
    const isPositive = change >= 0;
    const TrendIcon = isPositive ? TrendingUpIcon : TrendingDownIcon;
    const color = isPositive ? theme.palette.success.main : theme.palette.error.main;

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, color }}>
        <TrendIcon fontSize="small" sx={{ mr: 0.5 }} />
        <Typography variant="body2" fontWeight={600}>
          {Math.abs(change)}%
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
          vs last period
        </Typography>
      </Box>
    );
  };

  return (
    <AppCard sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
          {title}
        </Typography>
        <Box sx={{ 
          p: 1, 
          borderRadius: 2, 
          backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : theme.palette.primary.light,
          color: theme.palette.primary.main,
          display: 'flex'
        }}>
          {icon}
        </Box>
      </Box>
      <Typography variant="h4" fontWeight={700}>
        {formattedValue}
      </Typography>
      {renderTrend()}
    </AppCard>
  );
});

export const KpiCards = ({ kpis }) => {
  if (!kpis) return null;

  const cards = [
    {
      title: 'Total Revenue',
      value: kpis.totalRevenue,
      change: kpis.revenueChange,
      icon: <AttachMoneyIcon />,
      isCurrency: true
    },
    {
      title: 'Total Bookings',
      value: kpis.totalBookings,
      icon: <ConfirmationNumberIcon />,
    },
    {
      title: 'Total Customers',
      value: kpis.totalCustomers,
      icon: <PeopleIcon />,
    },
    {
      title: 'Total Organizers',
      value: kpis.totalOrganizers,
      icon: <StoreIcon />,
    },
    {
      title: 'Total Events',
      value: kpis.totalEvents,
      icon: <EventIcon />,
    },
    {
      title: 'Tickets Validated',
      value: kpis.ticketsValidated,
      icon: <QrCodeScannerIcon />,
    },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
          <KpiCard {...card} />
        </Grid>
      ))}
    </Grid>
  );
};
