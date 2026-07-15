import React, { memo } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { AppCard } from '../../../shared/components';
import { formatCurrency } from '../../../shared/utils/formatters';

export const RevenueChart = memo(({ data }) => {
  const theme = useTheme();

  if (!data || data.length === 0) {
    return (
      <AppCard sx={{ p: 3, height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No revenue data available</Typography>
      </AppCard>
    );
  }

  return (
    <AppCard sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Revenue Overview
      </Typography>
      <Box sx={{ width: '100%', height: 'calc(100% - 32px)', mt: 2 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{ 
                backgroundColor: theme.palette.background.paper,
                borderRadius: '8px',
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: theme.shadows[3]
              }}
              formatter={(value) => [formatCurrency(value), 'Revenue']}
              labelStyle={{ color: theme.palette.text.primary, fontWeight: 600, marginBottom: '4px' }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke={theme.palette.primary.main} 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </AppCard>
  );
});
