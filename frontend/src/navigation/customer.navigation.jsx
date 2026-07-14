import { ROUTES } from '../shared/constants/routes';
import EventIcon from '@mui/icons-material/Event';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import PersonIcon from '@mui/icons-material/Person';
import DashboardIcon from '@mui/icons-material/Dashboard';

export const customerNavigation = [
  {
    label: 'Dashboard',
    path: ROUTES.CUSTOMER.DASHBOARD,
    icon: <DashboardIcon />,
  },
  {
    label: 'My Bookings',
    path: ROUTES.CUSTOMER.BOOKINGS,
    icon: <EventIcon />,
  },
  {
    label: 'My Tickets',
    path: ROUTES.CUSTOMER.TICKETS,
    icon: <ConfirmationNumberIcon />,
  },
  {
    label: 'Profile',
    path: ROUTES.CUSTOMER.PROFILE,
    icon: <PersonIcon />,
  },
];
