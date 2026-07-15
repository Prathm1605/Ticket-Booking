import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { UsersTable } from '../components/UsersTable';
import { UserFilters } from '../components/UserFilters';
import { StatusDialogs } from '../components/StatusDialogs';
import { useUsers, useUpdateUserStatus, useDeleteUser } from '../hooks/useUsers';
import { AppErrorState } from '../../../shared/components';

const UsersPage = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: '',
    role: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const [dialogState, setDialogState] = useState({
    isOpen: false,
    user: null,
    actionType: null, // 'suspend', 'activate', 'delete'
  });

  const { data, isLoading, isFetching, error, refetch } = useUsers(filters);
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateUserStatus();
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser();

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handlePageChange = (page, limit) => {
    setFilters((prev) => ({ 
      ...prev, 
      page, 
      ...(limit && { limit }) 
    }));
  };

  const handleSortChange = (sortBy, sortOrder) => {
    setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
  };

  const openDialog = (user, actionType) => {
    setDialogState({ isOpen: true, user, actionType });
  };

  const closeDialog = () => {
    setDialogState({ isOpen: false, user: null, actionType: null });
  };

  const handleDialogConfirm = (user, actionType) => {
    if (actionType === 'suspend' || actionType === 'activate') {
      updateStatus(
        { id: user.id, isActive: actionType === 'activate' },
        { onSuccess: closeDialog }
      );
    } else if (actionType === 'delete') {
      deleteUser(user.id, { onSuccess: closeDialog });
    }
  };

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <AppErrorState 
          title="Failed to load users" 
          message={error.message} 
          onRetry={refetch} 
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage platform users, roles, and access.
        </Typography>
      </Box>

      <UserFilters 
        filters={filters} 
        onFilterChange={handleFilterChange} 
        onRefresh={refetch}
        isFetching={isFetching}
      />

      <UsersTable 
        users={data?.users || []} 
        pagination={data?.pagination || { page: 1, limit: 10, total: 0 }}
        isLoading={isLoading}
        onPageChange={handlePageChange}
        onSortChange={handleSortChange}
        onSuspend={(user) => openDialog(user, 'suspend')}
        onActivate={(user) => openDialog(user, 'activate')}
        onDelete={(user) => openDialog(user, 'delete')}
      />

      <StatusDialogs 
        isOpen={dialogState.isOpen}
        user={dialogState.user}
        actionType={dialogState.actionType}
        onClose={closeDialog}
        onConfirm={handleDialogConfirm}
        isPending={isUpdating || isDeleting}
      />
    </Container>
  );
};

export default UsersPage;
