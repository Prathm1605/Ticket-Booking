import React, { memo } from 'react';
import { Box, Typography, Button, Grid, useTheme } from '@mui/material';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import QrCodeScannerOutlinedIcon from '@mui/icons-material/QrCodeScannerOutlined';
import { AppCard } from '../../../shared/components';

const ActionButton = ({ title, icon, onClick }) => {
  const theme = useTheme();
  
  return (
    <Button
      fullWidth
      variant="outlined"
      onClick={onClick}
      sx={{
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        borderColor: 'divider',
        color: 'text.primary',
        borderRadius: 2,
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : 'primary.50',
          color: 'primary.main'
        }
      }}
    >
      <Box sx={{ color: 'inherit' }}>
        {icon}
      </Box>
      <Typography variant="body2" fontWeight={600} color="inherit">
        {title}
      </Typography>
    </Button>
  );
};

export const QuickActions = memo(() => {
  return (
    <AppCard sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Quick Actions
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Access common administrative tools and modules.
      </Typography>
      
      <Grid container spacing={2}>
        <Grid item xs={6} sm={4} md={2}>
          <ActionButton 
            title="Manage Users" 
            icon={<PeopleAltOutlinedIcon fontSize="large" />} 
            onClick={() => {}} 
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <ActionButton 
            title="Manage Organizers" 
            icon={<StorefrontOutlinedIcon fontSize="large" />} 
            onClick={() => {}} 
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <ActionButton 
            title="Manage Events" 
            icon={<EventAvailableOutlinedIcon fontSize="large" />} 
            onClick={() => {}} 
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <ActionButton 
            title="Manage Venues" 
            icon={<LocationCityOutlinedIcon fontSize="large" />} 
            onClick={() => {}} 
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <ActionButton 
            title="View Reports" 
            icon={<AssessmentOutlinedIcon fontSize="large" />} 
            onClick={() => {}} 
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <ActionButton 
            title="Validate Tickets" 
            icon={<QrCodeScannerOutlinedIcon fontSize="large" />} 
            onClick={() => {}} 
          />
        </Grid>
      </Grid>
    </AppCard>
  );
});
