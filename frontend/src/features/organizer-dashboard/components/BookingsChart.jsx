import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, useTheme } from '@mui/material';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { AppCard } from '../../../shared/components';

export const BookingsChart = ({ data }) => {
  const theme = useTheme();

  if (!data || data.length === 0) {
    return (
      <AppCard sx={{ p: 3, height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No booking statistics available</Typography>
      </AppCard>
    );
  }

  // Predefined colors matching our theme status semantics
  const getStatusColor = (status, index) => {
    switch (status.toUpperCase()) {
      case 'CONFIRMED':
        return theme.palette.success.main;
      case 'PENDING':
        return theme.palette.warning.main;
      case 'CANCELLED':
        return theme.palette.error.main;
      case 'REFUNDED':
        return theme.palette.info.main;
      default: {
        const colors = [theme.palette.primary.main, theme.palette.secondary.main, theme.palette.grey[500]];
        return colors[index % colors.length];
      }
    }
  };

  const chartData = data.map((item, index) => ({
    ...item,
    fill: getStatusColor(item.status, index),
  }));

  return (
    <AppCard sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Booking Statistics
      </Typography>
      <Box sx={{ width: '100%', height: 'calc(100% - 32px)' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="count"
              nameKey="status"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: theme.palette.background.paper,
                borderRadius: '8px',
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: theme.shadows[3]
              }}
              itemStyle={{ color: theme.palette.text.primary }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ fontSize: '13px', paddingTop: '20px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </AppCard>
  );
};

BookingsChart.propTypes = {
  data: PropTypes.array
};
