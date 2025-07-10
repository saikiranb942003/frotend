import api from '../../api/axios';
import { toast } from 'react-toastify';


export const handleDelete = async (id, onSuccess) => {
  if (!confirm('Are you sure you want to delete this user?')) return;

  try {
    await api.delete(`/api/auth/users/${id}`);
    toast.success('User deleted successfully');
    if (onSuccess) onSuccess(); 
  } catch (error) {
    toast.error('Failed to delete user');
    console.error(error);
  }
};


export const handleUpdate = async (id, updatedData, onSuccess) => {
  try {
    const response = await api.put(`/api/auth/users/${id}`, updatedData);
    toast.success('User updated successfully');
    if (onSuccess) onSuccess(response.data);
  } catch (error) {
    toast.error('Failed to update user');
    console.error(error);
  }
};
