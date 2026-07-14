import React from 'react';
import PropTypes from 'prop-types';
import { Box, Button, Typography } from '@mui/material';

// Generate next 7 days for demo purposes
// In a real app, this might come from the backend or be dynamically generated based on available shows
const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    dates.push(d);
  }
  return dates;
};

export const DateSelector = ({ selectedDate, onSelectDate }) => {
  const dates = generateDates();

  const handleSelect = (dateStr) => {
    onSelectDate(dateStr);
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        gap: 2, 
        overflowX: 'auto', 
        pb: 2,
        '&::-webkit-scrollbar': { height: 6 },
        '&::-webkit-scrollbar-thumb': { backgroundColor: 'action.disabled', borderRadius: 4 },
      }}
    >
      {dates.map((date, idx) => {
        // We'll use YYYY-MM-DD as the value
        const dateStr = date.toISOString().split('T')[0];
        const isSelected = selectedDate === dateStr;
        
        const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
        const dayNumber = date.getDate();
        const monthName = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date);

        return (
          <Button
            key={idx}
            variant={isSelected ? 'contained' : 'outlined'}
            onClick={() => handleSelect(dateStr)}
            sx={{
              minWidth: 80,
              flexDirection: 'column',
              py: 1.5,
              borderRadius: 3,
              borderColor: isSelected ? 'primary.main' : 'divider',
              color: isSelected ? 'primary.contrastText' : 'text.primary',
            }}
          >
            <Typography variant="caption" sx={{ opacity: 0.8, mb: 0.5 }}>
              {idx === 0 ? 'TODAY' : dayName.toUpperCase()}
            </Typography>
            <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1 }}>
              {dayNumber}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8, mt: 0.5 }}>
              {monthName}
            </Typography>
          </Button>
        );
      })}
    </Box>
  );
};

DateSelector.propTypes = {
  selectedDate: PropTypes.string,
  onSelectDate: PropTypes.func.isRequired,
};
