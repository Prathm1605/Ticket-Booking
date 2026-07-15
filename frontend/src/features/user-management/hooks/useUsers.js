import { useQuery } from '@tanstack/react-query';
import { userManagementService } from '../services/user.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { useQueryClient } from '@tanstack/react-query';

export const useUsers = (params = {}, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.ADMIN_USERS.LIST(params),
    queryFn: () => userManagementService.getUsers(params),
    keepPreviousData: true,
    ...options,
  });
};

export const useUser = (id, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.ADMIN_USERS.DETAILS(id),
    queryFn: () => userManagementService.getUserById(id),
    enabled: !!id,
    ...options,
  });
};

export const useUpdateUserStatus = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutationHandler(
    (data) => userManagementService.updateUserStatus(data),
    {
      onSuccess: () => {
        // Invalidate list queries
        queryClient.invalidateQueries({
          predicate: (query) => query.queryKey[0] === 'admin_users',
        });
      },
      ...options,
    }
  );
};

export const useDeleteUser = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutationHandler(
    (id) => userManagementService.deleteUser(id),
    {
      onSuccess: () => {
        // Invalidate list queries
        queryClient.invalidateQueries({
          predicate: (query) => query.queryKey[0] === 'admin_users',
        });
      },
      ...options,
    }
  );
};
