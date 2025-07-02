import React from 'react';
import './styles/menuAppBar.css';
import IconButton from '@mui/material/IconButton';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTranslation } from 'react-i18next';
import { useMenuAppBarHook } from './hooks/useMenuAppBarHook';

const MenuAppBar = () => {
  const {
    isAuthenticated,
    anchorEl,
    handleMenu,
    handleClose,
    handleLogout,
    handleNavigate,
  } = useMenuAppBarHook();

  const { t } = useTranslation();

  if (!isAuthenticated) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">{t('MyApp')}</h1>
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
