import React, { memo } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { AppCard } from '../../../shared/components';

export const UserDistributionChart = memo(({ data }) => {
  const theme = useTheme();

  if (!data || data.length === 0) {
    return (
      <AppCard sx={{ p: 3, height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No user distribution data available</Typography>
      </AppCard>
    );
  }

  const getRoleColor = (role, index) => {
    switch (role?.toUpperCase()) {
      case 'ADMIN': return theme.palette.error.main;
      case 'ORGANIZER': return theme.palette.warning.main;
      case 'CUSTOMER': return theme.palette.primary.main;
      default:
        const colors = [theme.palette.info.main, theme.palette.success.main, theme.palette.secondary.main];
        return colors[index % colors.length];
    }
  };

  const chartData = data.map((item, index) => ({
    ...item,
    fill: getRoleColor(item.role, index),
  }));

  return (
    <AppCard sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        User Distribution
      </Typography>
      <Box sx={{ width: '100%', height: 'calc(100% - 32px)' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              outerRadius={90}
              dataKey="count"
              nameKey="role"
              stroke={theme.palette.background.paper}
              strokeWidth={2}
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
});
