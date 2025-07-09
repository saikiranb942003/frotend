import React from 'react';
import './styles/menuAppBar.css';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTranslation } from 'react-i18next';
import { useMenuAppBarHook } from './hooks/useMenuAppBarHook'; 
import {  Avatar } from '@mui/material';
import Loader from '../../components/common/Loader';
import { getAvatarSrc } from '../../utils/getAvatarSrc';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const MenuAppBar = () => {
  const {
    isAuthenticated, 
    user,
    anchorEl,
    handleMenu,
    handleClose,
    handleLogout,
    handleNavigate,
  } = useMenuAppBarHook();
  const [loadingNav, setLoadingNav] = React.useState(false);
 
  const { t } = useTranslation();  

  if (!isAuthenticated) return null; 
  // const getAvatarSrc = () => {
  //   if (!user) return '';

  //   if (user.profilePic) {
  //     return `${API_BASE_URL}${user.profilePic}`;
  //   }

  //   if (user.email) {
  //     return `https://i.pravatar.cc/150?u=${user.email}`;
  //   }

  //   return '';
  // };


  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">{t('MyApp')}</h1>
        <ul className="nav-links">
          <li>
           <IconButton onClick={handleMenu} color="inherit">
              {user?.profilePic || user?.email ? (
               <Avatar
                   src={getAvatarSrc(user)} 
                   alt={user?.username || 'User'}        
                />
              ) : (
                <Avatar />
              )}
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={async () => { setLoadingNav(true); await handleNavigate('/'); setLoadingNav(false); }}>{t('home')}</MenuItem>
              <MenuItem onClick={async () => { setLoadingNav(true); await handleNavigate('/profile'); setLoadingNav(false); }}>{t('profile')}</MenuItem>
              <MenuItem onClick={async () => { setLoadingNav(true); await handleNavigate('/users1'); setLoadingNav(false); }}>{t('users1')}</MenuItem>
              <MenuItem onClick={async () => { setLoadingNav(true); await handleNavigate('/users2'); setLoadingNav(false); }}>{t('users2')}</MenuItem>
              <MenuItem onClick={async () => { setLoadingNav(true); await handleNavigate('/users3'); setLoadingNav(false); }}>{t('users3')}</MenuItem>
              <MenuItem onClick={async () => { setLoadingNav(true); await handleNavigate('/users4'); setLoadingNav(false); }}>{t('users4')}</MenuItem>
              <MenuItem onClick={handleLogout}>{t('logout')}</MenuItem>
            </Menu>
          </li>
        </ul>
      </div>
      {loadingNav && <Loader />}
    </nav>
  );
};

export default MenuAppBar;
