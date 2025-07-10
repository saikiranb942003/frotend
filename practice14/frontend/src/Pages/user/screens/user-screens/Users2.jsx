import React from 'react';
import useFetchUsers from '../../hooks/useFetchUsers';
import SearchBar from '@/components/Table/components/SearchBar';
import UserTableBody from '@/components/Table/components/UserTableBody';
import UserPagination from '@/components/common/pagination/UserPagination';
import { Paper, TableContainer, Typography } from '@mui/material';

const Users2 = () => {
  const {
    searchTerm, setSearchTerm, filteredUsers,
    page, setPage, rowsPerPage, setRowsPerPage,
    paginatedUsers, fetchUsers
  } = useFetchUsers();

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 800, m: '80px auto', p: 2 }}>
      <Typography variant="h5" align="center" mb={2}>All Users </Typography>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} setPage={setPage} />
      <UserTableBody users={paginatedUsers} refreshUsers={fetchUsers} mode="pagination" />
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

export default Users2;
