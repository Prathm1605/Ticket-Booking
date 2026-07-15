import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { OrganizersTable } from '../components/OrganizersTable';
import { UserFilters } from '../../user-management/components/UserFilters'; // Reuse filters
import { StatusDialogs } from '../../user-management/components/StatusDialogs'; // Reuse dialogs
import { useOrganizers, useUpdateOrganizerStatus, useDeleteOrganizer } from '../hooks/useOrganizers';
import { AppErrorState } from '../../../shared/components';

const OrganizersPage = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const [dialogState, setDialogState] = useState({
    isOpen: false,
    user: null,
    actionType: null, // 'suspend', 'activate', 'delete'
  });

  const { data, isLoading, isFetching, error, refetch } = useOrganizers(filters);
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateOrganizerStatus();
  const { mutate: deleteOrganizer, isPending: isDeleting } = useDeleteOrganizer();

  const handleFilterChange = (newFilters) => {
    // Remove role from filters since this page only deals with organizers
    // eslint-disable-next-line no-unused-vars
    const { role, ...restFilters } = newFilters;
    setFilters((prev) => ({ ...prev, ...restFilters }));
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
      deleteOrganizer(user.id, { onSuccess: closeDialog });
    }
  };

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <AppErrorState 
          title="Failed to load organizers" 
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
          Organizer Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Approve, suspend, and manage event organizers.
        </Typography>
      </Box>

      {/* Reuse UserFilters but hide role dropdown by overriding it or ignoring it */}
      <UserFilters 
        filters={filters} 
        onFilterChange={handleFilterChange} 
        onRefresh={refetch}
        isFetching={isFetching}
      />

      <OrganizersTable 
        organizers={data?.organizers || []} 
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

export default OrganizersPage;
