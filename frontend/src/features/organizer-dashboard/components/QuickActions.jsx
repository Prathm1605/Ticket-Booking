import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import BarChartIcon from '@mui/icons-material/BarChart';
import { AppCard } from '../../../shared/components';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';

const ActionButton = ({ title, icon, onClick }) => (
  <AppCard 
    sx={{ 
      p: 2, 
      display: 'flex', 
      alignItems: 'center', 
      gap: 2,
      cursor: 'pointer',
      transition: 'all 0.2s',
      '&:hover': {
        bgcolor: 'action.hover',
        transform: 'translateY(-2px)'
      }
    }}
    onClick={onClick}
  >
    <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'flex' }}>
      {icon}
    </Box>
    <Typography variant="body1" fontWeight={600}>
      {title}
    </Typography>
  </AppCard>
);

export const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Quick Actions
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <ActionButton 
            title="Create Event" 
            icon={<AddCircleOutlinedIcon />} 
            onClick={() => navigate(ROUTES.ORGANIZER.EVENTS)} 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ActionButton 
            title="Manage Shows" 
            icon={<EventSeatIcon />} 
            onClick={() => navigate(ROUTES.ORGANIZER.SHOWS)} 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ActionButton 
            title="Manage Venues" 
            icon={<LocationCityIcon />} 
            onClick={() => navigate(ROUTES.ORGANIZER.VENUES)} 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ActionButton 
            title="View Reports" 
            icon={<BarChartIcon />} 
            onClick={() => navigate(ROUTES.ORGANIZER.REPORTS)} 
          />
        </Grid>
      </Grid>
    </Box>
  );
};
