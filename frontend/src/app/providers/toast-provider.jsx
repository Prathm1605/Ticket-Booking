import PropTypes from 'prop-types';
import { Toaster } from 'react-hot-toast';

export const AppToastProvider = ({ children }) => {
  return (
    <>
      {children}
      <Toaster position="top-right" />
    </>
  );
};

AppToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
