import { shape } from './shape';

export const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadiusMd,
        textTransform: 'none',
        fontWeight: 600,
        boxShadow: 'none',
        '&:hover': {
          boxShadow: 'none',
        },
      },
      sizeLarge: {
        height: 48,
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      variant: 'outlined',
    },
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: shape.borderRadiusMd,
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadiusLg,
        boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.1), 0px 1px 2px 0px rgba(0,0,0,0.06)',
      },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: shape.borderRadiusXl,
      },
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        borderRight: 'none',
      },
    },
  },
  MuiTable: {
    styleOverrides: {
      root: {
        // Table overrides if needed
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadiusPill,
        fontWeight: 500,
      },
    },
  },
  MuiSnackbar: {
    styleOverrides: {
      root: {
        // Snackbar overrides
      },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        borderRadius: shape.borderRadiusSm,
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        backgroundImage: 'none',
      },
      rounded: {
        borderRadius: shape.borderRadiusLg,
      },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: shape.borderRadiusMd,
        boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -1px rgba(0,0,0,0.06)',
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadiusSm,
        margin: '0 8px',
      },
    },
  },
  MuiTabs: {
    styleOverrides: {
      indicator: {
        borderRadius: `${shape.borderRadiusSm}px ${shape.borderRadiusSm}px 0 0`,
      },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        fontWeight: 500,
      },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadiusMd,
      },
    },
  },
  MuiAccordion: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadiusMd,
        '&:before': {
          display: 'none',
        },
        '&.Mui-expanded': {
          margin: 0,
        },
      },
    },
  },
};
