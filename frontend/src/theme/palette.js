const commonPalette = {
  primary: {
    main: '#4F46E5', // Indigo 600
    light: '#818CF8', // Indigo 400
    dark: '#3730A3', // Indigo 800
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#10B981', // Emerald 500
    light: '#34D399', // Emerald 400
    dark: '#059669', // Emerald 600
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#22C55E', // Green 500
    light: '#4ADE80',
    dark: '#16A34A',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#F59E0B', // Amber 500
    light: '#FBBF24',
    dark: '#D97706',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#EF4444', // Red 500
    light: '#F87171',
    dark: '#DC2626',
    contrastText: '#FFFFFF',
  },
  info: {
    main: '#3B82F6', // Blue 500
    light: '#60A5FA',
    dark: '#2563EB',
    contrastText: '#FFFFFF',
  },
  grey: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
};

export const lightPalette = {
  mode: 'light',
  ...commonPalette,
  text: {
    primary: commonPalette.grey[900],
    secondary: commonPalette.grey[600],
    disabled: commonPalette.grey[400],
  },
  background: {
    paper: '#FFFFFF',
    default: commonPalette.grey[50],
  },
  divider: commonPalette.grey[200],
  action: {
    active: commonPalette.grey[600],
    hover: 'rgba(17, 24, 39, 0.04)', // grey[900] at 4%
    selected: 'rgba(17, 24, 39, 0.08)', // grey[900] at 8%
    disabled: 'rgba(17, 24, 39, 0.26)',
    disabledBackground: 'rgba(17, 24, 39, 0.12)',
    focus: 'rgba(17, 24, 39, 0.12)',
  },
};

export const darkPalette = {
  mode: 'dark',
  ...commonPalette,
  text: {
    primary: '#FFFFFF',
    secondary: commonPalette.grey[400],
    disabled: commonPalette.grey[600],
  },
  background: {
    paper: commonPalette.grey[900],
    default: '#000000',
  },
  divider: commonPalette.grey[800],
  action: {
    active: commonPalette.grey[400],
    hover: 'rgba(255, 255, 255, 0.08)',
    selected: 'rgba(255, 255, 255, 0.16)',
    disabled: 'rgba(255, 255, 255, 0.3)',
    disabledBackground: 'rgba(255, 255, 255, 0.12)',
    focus: 'rgba(255, 255, 255, 0.12)',
  },
};
