import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const handleDelete = async (id, onSuccess) => {
  if (!confirm('Are you sure you want to delete this user?')) return;

  try {
    await axios.delete(`${API_BASE_URL}/api/auth/users/${id}`);
    toast.success('User deleted successfully');
    if (onSuccess) onSuccess(); 
  } catch (error) {
    toast.error('Failed to delete user');
    console.error(error);
  }
};


export const handleUpdate = async (id, updatedData, onSuccess) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/api/auth/users/${id}`, updatedData);
    toast.success('User updated successfully');
    if (onSuccess) onSuccess(response.data);
  } catch (error) {
    toast.error('Failed to update user');
    console.error(error);
  }
};
