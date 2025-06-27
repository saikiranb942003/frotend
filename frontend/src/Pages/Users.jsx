
import React from 'react';
import useFetchUsers from '../hooks/useFetchUsers';
import UserTable from '../components/UserTable/UserTable';

const Users = () => {
  const {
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
    />
  );
};

export default Users;
