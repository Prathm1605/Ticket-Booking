import { ROUTES } from '../shared/constants/routes';
import DashboardIcon from '@mui/icons-material/Dashboard';
import EventIcon from '@mui/icons-material/Event';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import PlaceIcon from '@mui/icons-material/Place';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AssessmentIcon from '@mui/icons-material/Assessment';

export const organizerNavigation = [
  {
    label: 'Dashboard',
    path: ROUTES.ORGANIZER.DASHBOARD,
    icon: <DashboardIcon />,
  },
  {
    label: 'Events',
    path: ROUTES.ORGANIZER.EVENTS,
    icon: <EventIcon />,
  },
  {
    label: 'Shows',
    path: ROUTES.ORGANIZER.SHOWS,
    icon: <TheaterComedyIcon />,
  },
  {
    label: 'Venues',
    path: ROUTES.ORGANIZER.VENUES,
    icon: <PlaceIcon />,
  },
  {
    label: 'Pricing',
    path: ROUTES.ORGANIZER.PRICING,
    icon: <AttachMoneyIcon />,
  },
  {
    label: 'Reports',
    path: ROUTES.ORGANIZER.REPORTS,
    icon: <AssessmentIcon />,
  },
];
