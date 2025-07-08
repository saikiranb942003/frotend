import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../../redux-thunk-saga/saga/auth/auth.slice';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const useMenuAppBarHook = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null); 
   const [user, setUser] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    handleClose();
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  }; 

   useEffect(() => {
    if (!isAuthenticated) return;

    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error('Failed to fetch user for navbar:', err);
      }
    };

    fetchUser();
  }, [isAuthenticated]); 

  return {
    isAuthenticated, 
    user,
    anchorEl,
    handleMenu,
    handleClose,
    handleLogout,
    handleNavigate,
  };
};
