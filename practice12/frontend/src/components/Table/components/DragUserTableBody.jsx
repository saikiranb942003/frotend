import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import {
  Table, TableHead, TableBody, TableRow, TableCell
} from '@mui/material';
import { handleDelete } from '@/network/services/user.service';
import UserEditDialog from './UserEditDialog';
import Button from '../../common/BasicButton';

function DraggableRow({ user, refreshUsers, onEdit, id }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: 'grab',
  };

  return (
    <TableRow ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TableCell>{user.id}</TableCell>
      <TableCell>{user.username}</TableCell>
      <TableCell>{user.email}</TableCell>
      <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
      <TableCell>
        <Button label="Edit" onClick={() => onEdit(user)} color="primary" />
      </TableCell>
      <TableCell>
        <Button label="Delete" onClick={() => handleDelete(user.id, refreshUsers)} color="error" />
      </TableCell>
    </TableRow>
  );
}

const DragUserTableBody = ({ users, refreshUsers }) => {
  const [orderedUsers, setOrderedUsers] = useState(users);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor));

  useEffect(() => {
    setOrderedUsers(users);
  }, [users]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = orderedUsers.findIndex(u => u.id === active.id);
    const newIndex = orderedUsers.findIndex(u => u.id === over.id);

    setOrderedUsers(arrayMove(orderedUsers, oldIndex, newIndex));
  };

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
      <DndContext collisionDetection={closestCenter} sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext items={orderedUsers.map(user => user.id)} strategy={verticalListSortingStrategy}>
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
              {orderedUsers.map((user) => (
                <DraggableRow
                  key={user.id}
                  user={user}
                  id={user.id}
                  refreshUsers={refreshUsers}
                  onEdit={openEditDialog}
                />
              ))}
            </TableBody>
          </Table>
        </SortableContext>
      </DndContext>

      <UserEditDialog
        open={editOpen}
        handleClose={closeEditDialog}
        userData={selectedUser}
        onUserUpdated={refreshUsers}
      />
    </>
  );
};

export default DragUserTableBody;
