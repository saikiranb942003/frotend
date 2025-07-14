import React, { useState } from 'react';
import './styles/menuAppBar.css';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTranslation } from 'react-i18next';
import { useMenuAppBarHook } from './hooks/useMenuAppBarHook';
import { Avatar } from '@mui/material';
import Loader from '../../components/common/Loader';
import { getAvatarSrc } from '../../utils/getAvatarSrc';
import SidebarDrawer from '../../components/common/SidebarDrawer';
import MenuIcon from '@mui/icons-material/Menu';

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

  const [loadingNav, setLoadingNav] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { t } = useTranslation();

  if (!isAuthenticated) return null;

  const handleLinkClick = async (path) => {
    setLoadingNav(true);
    await handleNavigate(path);
    setLoadingNav(false);
    setDrawerOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          
          <IconButton
            onClick={() => setDrawerOpen(true)}
            color="inherit"
            sx={{ color: '#555' }}
          >
            <MenuIcon />
          </IconButton>

          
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
                <MenuItem onClick={() => handleLinkClick('/')}>{t('home')}</MenuItem>
                <MenuItem onClick={() => handleLinkClick('/profile')}>{t('profile')}</MenuItem>
                <MenuItem onClick={() => handleLinkClick('/users1')}>{t('users1')}</MenuItem>
                <MenuItem onClick={() => handleLinkClick('/users2')}>{t('users2')}</MenuItem>
                <MenuItem onClick={() => handleLinkClick('/users3')}>{t('users3')}</MenuItem>
                <MenuItem onClick={() => handleLinkClick('/users4')}>{t('users4')}</MenuItem>
                <MenuItem onClick={handleLogout}>{t('logout')}</MenuItem>
              </Menu>
            </li>
          </ul>
        </div>
      </nav>

      
      <SidebarDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        user={user}
        t={t}
        handleLinkClick={handleLinkClick}
        handleLogout={handleLogout}
      />

      {loadingNav && <Loader />}
    </>
  );
};

export default MenuAppBar;
