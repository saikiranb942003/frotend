import React from 'react';
import useFetchUsers from '../hooks/useFetchUsers';
import UserTable from '../../../components/Table';

const Users = () => {
  const { 
    fetchUsers,
    searchTerm,
    setSearchTerm,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    filteredUsers,
    paginatedUsers
  } = useFetchUsers(); 

  

  return (
    <UserTable
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      page={page}
      setPage={setPage}
      rowsPerPage={rowsPerPage}
      setRowsPerPage={setRowsPerPage}
      filteredUsers={filteredUsers}
      paginatedUsers={paginatedUsers} 
      refreshUsers={fetchUsers}
    />
  );
};

export default Users;
