import { formatCurrency } from '../../../shared/utils/formatters';

export const getStatusColor = (status, theme, index = 0) => {
  switch (status?.toUpperCase()) {
    case 'CONFIRMED':
    case 'PUBLISHED':
    case 'COMPLETED':
      return theme.palette.success.main;
    case 'PENDING':
    case 'UPCOMING':
      return theme.palette.warning.main;
    case 'CANCELLED':
      return theme.palette.error.main;
    case 'REFUNDED':
    case 'DRAFT':
      return theme.palette.info.main;
    default: {
      const colors = [theme.palette.primary.main, theme.palette.secondary.main, theme.palette.grey[500]];
      return colors[index % colors.length];
    }
  }
};
