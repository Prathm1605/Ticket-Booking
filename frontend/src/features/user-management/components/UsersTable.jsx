import React from 'react';
import { 
  Box, 
  IconButton, 
  Tooltip, 
  Menu, 
  MenuItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Chip
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import GppBadIcon from '@mui/icons-material/GppBad';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import DeleteIcon from '@mui/icons-material/Delete';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { AppTable } from '../../../shared/components';
import dayjs from 'dayjs';

export const UsersTable = ({ 
  users, 
  isLoading, 
  pagination, 
  onPageChange, 
  onSortChange,
  onActivate,
  onSuspend,
  onDelete
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedUser, setSelectedUser] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event, user) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedUser(null);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'ADMIN': return 'error';
      case 'ORGANIZER': return 'primary';
      default: return 'default';
    }
  };

  const columns = [
    {
      id: 'name',
      label: 'User',
      sortable: true,
      render: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar src={row.profileImage} alt={row.name}>
            {row.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {row.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {row.email}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      id: 'role',
      label: 'Role',
      sortable: false,
      render: (row) => (
        <Chip 
          label={row.role} 
          size="small" 
          color={getRoleColor(row.role)}
          variant={row.role === 'CUSTOMER' ? 'outlined' : 'filled'}
        />
      ),
    },
    {
      id: 'isActive',
      label: 'Status',
      sortable: false,
      render: (row) => (
        <Chip 
          label={row.isActive ? 'Active' : 'Suspended'} 
          size="small" 
          color={row.isActive ? 'success' : 'error'}
          sx={{ borderRadius: '4px' }}
        />
      ),
    },
    {
      id: 'createdAt',
      label: 'Joined',
      sortable: true,
      render: (row) => dayjs(row.createdAt).format('MMM DD, YYYY'),
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (row) => (
        <>
          <IconButton onClick={(e) => handleMenuClick(e, row)} size="small">
            <MoreVertIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <Box>
      <AppTable
        columns={columns}
        data={users}
        loading={isLoading}
        page={pagination.page - 1} // MUI uses 0-based index
        rowsPerPage={pagination.limit}
        totalCount={pagination.total}
        onPageChange={(e, newPage) => onPageChange(newPage + 1)}
        onRowsPerPageChange={(e) => {
          onPageChange(1, parseInt(e.target.value, 10));
        }}
        onSort={onSortChange}
        emptyMessage="No users found matching your criteria."
      />

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={() => { handleMenuClose(); /* View details */ }}>
          <ListItemIcon>
            <OpenInNewIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>

        {selectedUser?.isActive ? (
          <MenuItem 
            onClick={() => { onSuspend(selectedUser); handleMenuClose(); }}
            disabled={selectedUser?.role === 'ADMIN'}
            sx={{ color: 'warning.main' }}
          >
            <ListItemIcon>
              <GppBadIcon sx={{ fontSize: 18 }} color="inherit" />
            </ListItemIcon>
            <ListItemText>Suspend User</ListItemText>
          </MenuItem>
        ) : (
          <MenuItem 
            onClick={() => { onActivate(selectedUser); handleMenuClose(); }}
            sx={{ color: 'success.main' }}
          >
            <ListItemIcon>
              <VerifiedUserIcon sx={{ fontSize: 18 }} color="inherit" />
            </ListItemIcon>
            <ListItemText>Activate User</ListItemText>
          </MenuItem>
        )}

        <MenuItem 
          onClick={() => { onDelete(selectedUser); handleMenuClose(); }}
          disabled={selectedUser?.role === 'ADMIN'}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon>
            <DeleteIcon sx={{ fontSize: 18 }} color="inherit" />
          </ListItemIcon>
          <ListItemText>Delete User</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};
