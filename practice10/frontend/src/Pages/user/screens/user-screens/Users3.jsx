import React, { useState } from 'react';
import useFetchUsers from '../../hooks/useFetchUsers';
import SearchBar from '@/components/Table/components/SearchBar';
import UserTableBody from '@/components/Table/components/UserTableBody';
import { Button, Box, Paper, TableContainer, Typography } from '@mui/material';

const Users3 = () => {
  const {
    searchTerm, setSearchTerm,
    visibleUsers, fetchUsers,
    loadMoreUsers, hasMore
  } = useFetchUsers();

  const [loading, setLoading] = useState(false);

  const handleLoadMore = async () => {
    setLoading(true);
    await loadMoreUsers();
    setLoading(false);
  };

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 800, m: '80px auto', p: 2 }}>
      <Typography variant="h5" align="center" mb={2}>All Users </Typography>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <UserTableBody users={visibleUsers} refreshUsers={fetchUsers} mode="pagination" />

      {hasMore && (
        <Box textAlign="center" mt={2}>
          <Button variant="contained" onClick={handleLoadMore} disabled={loading}>
            {loading ? 'Loading...' : 'Load More'}
          </Button>
        </Box>
      )}
    </TableContainer>
  );
};

export default Users3;
