import PropTypes from 'prop-types';
import { AppQueryProvider } from './query-provider.jsx';
import { AppToastProvider } from './toast-provider.jsx';
import { AppThemeProvider } from './theme-provider.jsx';

export const AppProviders = ({ children }) => {
  return (
    <AppThemeProvider>
      <AppQueryProvider>
        <AppToastProvider>
          {children}
        </AppToastProvider>
      </AppQueryProvider>
    </AppThemeProvider>
  );
};

AppProviders.propTypes = {
  children: PropTypes.node.isRequired,
};
