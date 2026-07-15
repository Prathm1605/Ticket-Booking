import { useQuery } from '@tanstack/react-query';
import { organizerManagementService } from '../services/organizer.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { useMutationHandler } from '../../../shared/hooks/useMutationHandler';
import { useQueryClient } from '@tanstack/react-query';

export const useOrganizers = (params = {}, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.ADMIN_ORGANIZERS.LIST(params),
    queryFn: () => organizerManagementService.getOrganizers(params),
    keepPreviousData: true,
    ...options,
  });
};

export const useOrganizer = (id, options = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.ADMIN_ORGANIZERS.DETAILS(id),
    queryFn: () => organizerManagementService.getOrganizerById(id),
    enabled: !!id,
    ...options,
  });
};

export const useUpdateOrganizerStatus = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutationHandler(
    (data) => organizerManagementService.updateOrganizerStatus(data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          predicate: (query) => query.queryKey[0] === 'admin_organizers',
        });
      },
      ...options,
    }
  );
};

export const useDeleteOrganizer = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutationHandler(
    (id) => organizerManagementService.deleteOrganizer(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          predicate: (query) => query.queryKey[0] === 'admin_organizers',
        });
      },
      ...options,
    }
  );
};
