import React from 'react';
import PropTypes from 'prop-types';
import { Tabs as MuiTabs, Tab as MuiTab, Box } from '@mui/material';

/**
 * AppTabs
 * 
 * Reusable tabs component.
 * 
 * @example
 * <AppTabs 
 *   value={currentTab} 
 *   onChange={(e, val) => setTab(val)} 
 *   tabs={[{ label: 'Tab 1', value: 0 }, { label: 'Tab 2', value: 1 }]} 
 * />
 */
const AppTabs = ({ value, onChange, tabs, ...props }) => {
  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <MuiTabs value={value} onChange={onChange} {...props}>
        {tabs.map((tab, index) => (
          <MuiTab key={index} label={tab.label} value={tab.value !== undefined ? tab.value : index} disabled={tab.disabled} />
        ))}
      </MuiTabs>
    </Box>
  );
};

AppTabs.propTypes = {
  /** The value of the currently selected tab */
  value: PropTypes.any.isRequired,
  /** Callback fired when the value changes */
  onChange: PropTypes.func.isRequired,
  /** Array of tab configurations */
  tabs: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.node.isRequired,
    value: PropTypes.any,
    disabled: PropTypes.bool,
  })).isRequired,
};

export default AppTabs;
