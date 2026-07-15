import React, { memo } from 'react';
import { Box, Typography, Button, Chip, Avatar } from '@mui/material';
import { AppCard } from '../../../shared/components';
import { formatDate } from '../../../shared/utils/formatters';

export const RecentUsersTable = memo(({ users }) => {
  if (!users || users.length === 0) {
    return (
      <AppCard sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">No recent users found</Typography>
      </AppCard>
    );
  }

  const getRoleColor = (role) => {
    switch (role?.toUpperCase()) {
      case 'ADMIN': return 'error';
      case 'ORGANIZER': return 'warning';
      case 'CUSTOMER': return 'primary';
      default: return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'ACTIVE': return 'success';
      case 'SUSPENDED': return 'error';
      case 'PENDING': return 'warning';
      default: return 'default';
    }
  };

  return (
    <AppCard sx={{ p: 0, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>Recent Users</Typography>
        <Button size="small" variant="text">View All</Button>
      </Box>
      <Box sx={{ overflowX: 'auto', flexGrow: 1 }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <Box component="thead" sx={{ bgcolor: 'background.default' }}>
            <Box component="tr">
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>User</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Role</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Status</Box>
              <Box component="th" sx={{ textAlign: 'left', p: 2, color: 'text.secondary', fontWeight: 600, fontSize: '0.875rem' }}>Joined Date</Box>
            </Box>
          </Box>
          <Box component="tbody">
            {users.slice(0, 5).map((user) => (
              <Box component="tr" key={user.id} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { border: 0 } }}>
                <Box component="td" sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
                      {user.name?.charAt(0)?.toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={600}>{user.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                    </Box>
                  </Box>
                </Box>
                <Box component="td" sx={{ p: 2 }}>
                  <Chip 
                    label={user.role} 
                    size="small" 
                    color={getRoleColor(user.role)}
                    variant="outlined"
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </Box>
                <Box component="td" sx={{ p: 2 }}>
                  <Chip 
                    label={user.status || 'ACTIVE'} 
                    size="small" 
                    color={getStatusColor(user.status || 'ACTIVE')}
                    sx={{ fontWeight: 600, borderRadius: 1 }}
                  />
                </Box>
                <Box component="td" sx={{ p: 2, color: 'text.secondary' }}>
                  {formatDate(user.joinedDate)}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </AppCard>
  );
});
