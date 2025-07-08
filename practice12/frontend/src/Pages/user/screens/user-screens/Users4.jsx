import React, { useState, useEffect } from 'react';
import useFetchUsers from '../../hooks/useFetchUsers';
import SearchBar from '@/components/Table/components/SearchBar';
import UserTableBody from '@/components/Table/components/UserTableBody';
import CustomPagination from '@/components/common/pagination/CustomPagination';
import { Paper, TableContainer, Typography } from '@mui/material';

const Users4 = () => {
  const {
    searchTerm,
    setSearchTerm,
    filteredUsers,
    fetchUsers,
  } = useFetchUsers();

  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(5);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  ); 

  

  return ( 

    
    <TableContainer component={Paper} sx={{ maxWidth: 800, m: '80px auto', p: 2 }}>
      <Typography variant="h5" align="center" mb={2}>
        All Users 
      </Typography>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} setPage={setPage} />

      {filteredUsers.length > 0 ? (
        <>
          <UserTableBody
            users={paginatedUsers}
            refreshUsers={fetchUsers}
            mode="pagination"
          />
          <CustomPagination
            page={page}
            setPage={setPage}
            rowsPerPage={rowsPerPage}
            totalRows={filteredUsers.length}
          />
        </>
      ) : (
        <Typography align="center">No users found.</Typography>
      )}
    </TableContainer>
  );
};

export default Users4;
