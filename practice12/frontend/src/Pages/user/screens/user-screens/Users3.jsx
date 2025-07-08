import React, { useState } from 'react';
import useFetchUsers from '../../hooks/useFetchUsers';
import SearchBar from '@/components/Table/components/SearchBar';
import DragUserTableBody from '@/components/Table/components/DragUserTableBody';
import { Button, Box, Paper, TableContainer, Typography } from '@mui/material';
import Loader from '../../../../components/common/Loader';

const Users3 = () => {
  const {
    searchTerm, setSearchTerm,
    visibleUsers, fetchUsers,
    loadMoreUsers, hasMore
  } = useFetchUsers();

  const [loading, setLoading] = useState(false);
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));


  const handleLoadMore = async () => {
    setLoading(true);
    await loadMoreUsers(); 
    setLoading(false);
  };

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 800, m: '80px auto', p: 2 }}>
      <Typography variant="h5" align="center" mb={2}>Users </Typography>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <DragUserTableBody users={visibleUsers} refreshUsers={fetchUsers} />

      {hasMore && (
        <Box textAlign="center" mt={2}>
          <Button variant="contained" onClick={handleLoadMore} disabled={loading}>
            Load More 
          </Button> 
          {loading && <Loader /> }
        </Box>
      )}
    </TableContainer>
  );
};

export default Users3;
