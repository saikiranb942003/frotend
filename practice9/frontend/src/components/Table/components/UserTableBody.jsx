import React, { useState } from 'react';
import {
  Table, TableHead, TableBody, TableRow, TableCell
} from '@mui/material';
import InfiniteScroll from 'react-infinite-scroll-component';
import { handleDelete } from "@/network/services/user.service";
import UserEditDialog from './UserEditDialog';
import Button from '../../BasicButton';

const UserTableBody = ({ users, refreshUsers, loadMoreUsers, hasMore }) => {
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

  return (
    <>
      <InfiniteScroll
        dataLength={users.length}
        next={loadMoreUsers}
        hasMore={hasMore}
        loader={<h4 style={{ textAlign: 'center' }}>Loading...</h4>}
        scrollableTarget="scrollableDiv"
      >
        <Table id="scrollableDiv">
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
                  <Button
                    label="Edit"
                    color="primary"
                    onClick={() => openEditDialog(user)}
                  />
                </TableCell>
                <TableCell>
                  <Button
                    label="Delete"
                    color="error"
                    onClick={() => handleDelete(user.id, refreshUsers)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </InfiniteScroll>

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
