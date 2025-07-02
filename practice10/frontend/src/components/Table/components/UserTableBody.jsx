import React, { useState } from 'react';
import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import InfiniteScroll from 'react-infinite-scroll-component';
import { handleDelete } from "@/network/services/user.service";
import UserEditDialog from './UserEditDialog';
import Button from '../../BasicButton';

const UserTableBody = ({ users, refreshUsers, loadMoreUsers, hasMore, mode }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const openEditDialog = (user) => {
    setSelectedUser(user);
    setEditOpen(true);
  };

  const closeEditDialog = () => {
    setEditOpen(false);
    setSelectedUser(null);
  };

  const content = (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>ID</TableCell>
          <TableCell>Username</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Registered On</TableCell>
          <TableCell>Edit</TableCell>
          <TableCell>Delete</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.id}</TableCell>
            <TableCell>{user.username}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
            <TableCell>
              <Button label="Edit" onClick={() => openEditDialog(user)} color="primary" />
            </TableCell>
            <TableCell>
              <Button label="Delete" onClick={() => handleDelete(user.id, refreshUsers)} color="error" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <>
      {mode === 'infinite' ? (
  <InfiniteScroll
    dataLength={users.length}
    next={loadMoreUsers}
    hasMore={hasMore}
    loader={<h4 style={{ textAlign: 'center' }}>Loading...</h4>}
    scrollableTarget="scrollableDiv"
  >
    {content}
  </InfiniteScroll>
) : (
  <div>{content}</div> // Wrap with div to render properly
)}


      <UserEditDialog
        open={editOpen}
        handleClose={closeEditDialog}
        userData={selectedUser}
        onUserUpdated={refreshUsers}
      />
    </>
  );
};

export default UserTableBody;
