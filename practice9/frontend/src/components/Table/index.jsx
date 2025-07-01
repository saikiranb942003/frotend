import React from 'react';
import { Paper, Typography, TableContainer } from '@mui/material';
import SearchBar from './components/SearchBar';
import UserTableBody from './components/UserTableBody';
import UserPagination from './components/UserPagination';

const UserTable = ({
  searchTerm,
  setSearchTerm,
  page,
  setPage,
  rowsPerPage,
  setRowsPerPage,
  filteredUsers,
  paginatedUsers, 
  refreshUsers
}) => {
  return (
    <TableContainer component={Paper} sx={{ maxWidth: 800, margin: '80px auto', padding: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
        All Registered Users
      </Typography>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} setPage={setPage} />
      <UserTableBody users={paginatedUsers} refreshUsers={refreshUsers} />
      <UserPagination
        page={page}
        setPage={setPage}
        rowsPerPage={rowsPerPage}
        setRowsPerPage={setRowsPerPage}
        totalRows={filteredUsers.length}
      />
    </TableContainer>
  );
};

export default UserTable;
