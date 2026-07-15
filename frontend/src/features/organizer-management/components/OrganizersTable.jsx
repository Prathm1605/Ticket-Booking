import React from 'react';
import { 
  Box, 
  IconButton, 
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

export const OrganizersTable = ({ 
  organizers, 
  isLoading, 
  pagination, 
  onPageChange, 
  onSortChange,
  onActivate,
  onSuspend,
  onDelete
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedOrganizer, setSelectedOrganizer] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event, organizer) => {
    setAnchorEl(event.currentTarget);
    setSelectedOrganizer(organizer);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedOrganizer(null);
  };

  const columns = [
    {
      id: 'name',
      label: 'Organizer',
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
      id: 'stats',
      label: 'Events / Venues',
      sortable: false,
      render: (row) => (
        <Typography variant="body2">
          {row._count?.events || 0} Events &bull; {row._count?.venues || 0} Venues
        </Typography>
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
        data={organizers}
        loading={isLoading}
        page={pagination.page - 1} // MUI uses 0-based index
        rowsPerPage={pagination.limit}
        totalCount={pagination.total}
        onPageChange={(e, newPage) => onPageChange(newPage + 1)}
        onRowsPerPageChange={(e) => {
          onPageChange(1, parseInt(e.target.value, 10));
        }}
        onSort={onSortChange}
        emptyMessage="No organizers found matching your criteria."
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

        {selectedOrganizer?.isActive ? (
          <MenuItem 
            onClick={() => { onSuspend(selectedOrganizer); handleMenuClose(); }}
            sx={{ color: 'warning.main' }}
          >
            <ListItemIcon>
              <GppBadIcon sx={{ fontSize: 18 }} color="inherit" />
            </ListItemIcon>
            <ListItemText>Suspend Organizer</ListItemText>
          </MenuItem>
        ) : (
          <MenuItem 
            onClick={() => { onActivate(selectedOrganizer); handleMenuClose(); }}
            sx={{ color: 'success.main' }}
          >
            <ListItemIcon>
              <VerifiedUserIcon sx={{ fontSize: 18 }} color="inherit" />
            </ListItemIcon>
            <ListItemText>Activate Organizer</ListItemText>
          </MenuItem>
        )}

        <MenuItem 
          onClick={() => { onDelete(selectedOrganizer); handleMenuClose(); }}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon>
            <DeleteIcon sx={{ fontSize: 18 }} color="inherit" />
          </ListItemIcon>
          <ListItemText>Delete Organizer</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};
