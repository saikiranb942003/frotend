import React from 'react';
import { Paper, Typography, TableContainer } from '@mui/material';
import SearchBar from './components/SearchBar';
import UserTableBody from './components/UserTableBody';

const UserTable = ({
  searchTerm,
  setSearchTerm,
  visibleUsers,
  refreshUsers,
  loadMoreUsers,
  hasMore
}) => {
  return (
    <TableContainer
      component={Paper}
      sx={{ maxWidth: 800, margin: '80px auto', padding: 2, height: '80vh', overflowY: 'auto' }}
      id="scrollableDiv"
    >
      <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
        All Registered Users
      </Typography>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} setPage={() => {}} />
      <UserTableBody
        users={visibleUsers}
        refreshUsers={refreshUsers}
        loadMoreUsers={loadMoreUsers}
        hasMore={hasMore}
      />
    </TableContainer>
  );
};

export default UserTable;
