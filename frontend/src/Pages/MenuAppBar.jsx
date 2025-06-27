import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import IconButton from '@mui/material/IconButton';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem'; 
import {useTranslation} from 'react-i18next'; 

const MenuAppBar = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
   const {t, i18n } = useTranslation(); 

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

  if (!isAuthenticated) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">MyApp</h1>
        <ul className="nav-links">
         
          <li>
            <IconButton onClick={handleMenu} color="inherit">
              <AccountCircle style={{ color: 'white' }} />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            > 
             <MenuItem onClick={() => handleNavigate('/')}>{t('home')}</MenuItem>
              <MenuItem onClick={() => handleNavigate('/profile')}>{t('profile')}</MenuItem>
              <MenuItem onClick={() => handleNavigate('/users')}>{t('users')}</MenuItem>
              <MenuItem onClick={handleLogout}>{t('logout')}</MenuItem>
            </Menu>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default MenuAppBar;
