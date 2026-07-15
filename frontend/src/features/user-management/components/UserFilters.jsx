import React, { useState } from 'react';
import { 
  Box, 
  Card, 
  Grid, 
  MenuItem, 
  InputAdornment, 
  IconButton, 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import { AppTextField, AppSelect, AppButton } from '../../../shared/components';

export const UserFilters = ({ filters, onFilterChange, onRefresh, isFetching }) => {
  const [searchValue, setSearchValue] = useState(filters.search || '');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onFilterChange({ search: searchValue, page: 1 });
  };

  const handleSearchReset = () => {
    setSearchValue('');
    onFilterChange({ search: '', page: 1 });
  };

  return (
    <Card sx={{ p: 3, mb: 3 }}>
      <form onSubmit={handleSearchSubmit}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <AppTextField
              fullWidth
              placeholder="Search by name, email, or phone..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: searchValue && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={handleSearchReset}>
                      &times;
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={3}>
            <AppSelect
              fullWidth
              value={filters.role || ''}
              onChange={(e) => onFilterChange({ role: e.target.value, page: 1 })}
              displayEmpty
            >
              <MenuItem value="">All Roles</MenuItem>
              <MenuItem value="CUSTOMER">Customer</MenuItem>
              <MenuItem value="ORGANIZER">Organizer</MenuItem>
              <MenuItem value="ADMIN">Admin</MenuItem>
            </AppSelect>
          </Grid>

          <Grid item xs={12} md={3}>
            <AppSelect
              fullWidth
              value={filters.status || ''}
              onChange={(e) => onFilterChange({ status: e.target.value, page: 1 })}
              displayEmpty
            >
              <MenuItem value="">All Statuses</MenuItem>
              <MenuItem value="ACTIVE">Active</MenuItem>
              <MenuItem value="SUSPENDED">Suspended</MenuItem>
            </AppSelect>
          </Grid>
          
          <Grid item xs={12} md={2}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <AppButton type="submit" variant="contained" fullWidth>
                Search
              </AppButton>
              <AppButton 
                variant="outlined" 
                color="secondary"
                onClick={onRefresh}
                loading={isFetching}
                sx={{ minWidth: '48px', p: 1 }}
              >
                <RefreshIcon sx={{ fontSize: 20 }} />
              </AppButton>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Card>
  );
};
