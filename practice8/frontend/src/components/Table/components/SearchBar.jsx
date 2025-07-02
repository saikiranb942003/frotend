import React from 'react';
import { TextField } from '@mui/material';

const SearchBar = ({ searchTerm, setSearchTerm, setPage }) => {
  return (
    <TextField
      label="Search by username or email"
      variant="outlined"
      fullWidth
      sx={{ mb: 2 }}
      value={searchTerm}
      onChange={(e) => {
        setSearchTerm(e.target.value);
        setPage(0);
      }}
    />
  );
};

export default SearchBar;
