import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function useFetchUsers() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(10); 
   
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5); 

  const fetchUsers = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/auth/users`);
      setUsers(response.data);
    } catch (error) {
      toast.error('Failed to fetch users');
      console.error(error);
    }
  }, []); 

  

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleUsers = filteredUsers.slice(0, visibleCount);

  const loadMoreUsers = () => {
    setVisibleCount((prev) => prev + 10);
  }; 

  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const hasMore = visibleUsers.length < filteredUsers.length;

  return {
    users,
    fetchUsers,
    searchTerm,
    setSearchTerm,
    filteredUsers,
    visibleUsers,
    loadMoreUsers, 
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    paginatedUsers,
    hasMore, 
    visibleUsers 
  };
}
