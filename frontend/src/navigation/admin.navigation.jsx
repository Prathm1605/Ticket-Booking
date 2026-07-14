import { ROUTES } from '../shared/constants/routes';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import AssessmentIcon from '@mui/icons-material/Assessment';
import GppGoodIcon from '@mui/icons-material/GppGood';

export const adminNavigation = [
  {
    label: 'Dashboard',
    path: ROUTES.ADMIN.DASHBOARD,
    icon: <DashboardIcon />,
  },
  {
    label: 'User Management',
    path: ROUTES.ADMIN.USERS,
    icon: <GroupIcon />,
  },
  {
    label: 'Platform Reports',
    path: ROUTES.ADMIN.REPORTS,
    icon: <AssessmentIcon />,
  },
  {
    label: 'Ticket Validation',
    path: ROUTES.ADMIN.TICKET_VALIDATION,
    icon: <GppGoodIcon />,
  },
];
