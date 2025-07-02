import React from 'react';
import useFetchUsers from '../hooks/useFetchUsers';
import UserTable from '../../../components/Table';

const Users = () => {
  const {
    fetchUsers,
    searchTerm,
    setSearchTerm,
    filteredUsers,
    visibleUsers,
    loadMoreUsers,
    hasMore,
  } = useFetchUsers();

  return (
    <UserTable
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      filteredUsers={filteredUsers}
      visibleUsers={visibleUsers}
      refreshUsers={fetchUsers}
      loadMoreUsers={loadMoreUsers}
      hasMore={hasMore}
    />
  );
};

export default Users;
