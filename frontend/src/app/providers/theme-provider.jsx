import PropTypes from 'prop-types';
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';
import { createAppTheme, GlobalStyles } from '../../theme';
import { useMemo } from 'react';

export const AppThemeProvider = ({ children }) => {
  // In the future, this could be driven by a global state or system preference
  const currentMode = 'light';
  
  // Memoize theme creation
  const theme = useMemo(() => createAppTheme(currentMode), [currentMode]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles />
      {children}
    </MuiThemeProvider>
  );
};

AppThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
