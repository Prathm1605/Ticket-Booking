import React from 'react';
import PropTypes from 'prop-types';
import AppTextField from '../input/AppTextField';

/**
 * AppTextArea
 * 
 * Reusable text area component based on AppTextField.
 * 
 * @example
 * <AppTextArea label="Description" name="desc" minRows={4} />
 */
const AppTextArea = React.forwardRef((props, ref) => {
  return (
    <AppTextField
      ref={ref}
      multiline
      minRows={props.minRows || 3}
      {...props}
    />
  );
});

AppTextArea.displayName = 'AppTextArea';

AppTextArea.propTypes = {
  /** Minimum number of rows to display */
  minRows: PropTypes.number,
};

AppTextArea.defaultProps = {
  minRows: 3,
};

export default AppTextArea;
