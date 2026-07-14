import { createTheme } from '@mui/material/styles';
import { lightPalette, darkPalette } from './palette';
import { typography } from './typography';
import { spacing } from './spacing';
import { shape } from './shape';
import { shadows } from './shadows';
import { breakpoints } from './breakpoints';
import { components } from './components';

export const createAppTheme = (mode = 'light') => {
  const palette = mode === 'light' ? lightPalette : darkPalette;

  return createTheme({
    palette,
    typography,
    spacing,
    shape,
    shadows,
    breakpoints,
    components,
  });
};

export { GlobalStyles } from './globalStyles';
export * from './tokens';
