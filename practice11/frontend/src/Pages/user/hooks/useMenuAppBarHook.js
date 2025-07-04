import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../../redux-thunk-saga/saga/auth/auth.slice';
import { useNavigate } from 'react-router-dom';

export const useMenuAppBarHook = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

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

  return {
    isAuthenticated,
    anchorEl,
    handleMenu,
    handleClose,
    handleLogout,
    handleNavigate,
  };
};
