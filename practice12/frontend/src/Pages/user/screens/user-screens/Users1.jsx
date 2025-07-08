import React from 'react';
import useFetchUsers from '../../hooks/useFetchUsers';
import SearchBar from '@/components/Table/components/SearchBar';
import UserTableBody from '@/components/Table/components/UserTableBody';
import { Paper, TableContainer, Typography } from '@mui/material';

const Users1 = () => {
  const {
    searchTerm, setSearchTerm,
    visibleUsers, fetchUsers,
    loadMoreUsers, hasMore
  } = useFetchUsers();

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 800, m: '80px auto', p: 2, height: '80vh', overflowY: 'auto' }} id="scrollableDiv">
      <Typography variant="h5" align="center" mb={2}>All Users </Typography>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <UserTableBody users={visibleUsers} refreshUsers={fetchUsers} loadMoreUsers={loadMoreUsers} hasMore={hasMore} mode="infinite" />
    </TableContainer>
  );
};

export default Users1;
