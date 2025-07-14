import React from 'react';
import {
  Avatar,
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import { getAvatarSrc } from '../../utils/getAvatarSrc';

const SidebarDrawer = ({
  open,
  onClose,
  user,
  t,
  handleLinkClick,
  handleLogout,
}) => {
  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={{ width: 250, p: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Avatar
            src={getAvatarSrc(user)}
            alt={user?.username || 'User'}
            sx={{ width: 80, height: 80, margin: '0 auto', mb: 1 }}
          />
          <Typography variant="h6">{user?.username || 'User'}</Typography>
          <Typography variant="body2">{user?.email}</Typography>
        </Box>

        <Divider />

        <List>
          <ListItem button onClick={() => handleLinkClick('/')}>
            <ListItemText primary={t('home')} />
          </ListItem>
          <ListItem button onClick={() => handleLinkClick('/profile')}>
            <ListItemText primary={t('profile')} />
          </ListItem>
          <ListItem button onClick={() => handleLinkClick('/users1')}>
            <ListItemText primary={t('users1')} />
          </ListItem>
          <ListItem button onClick={() => handleLinkClick('/users2')}>
            <ListItemText primary={t('users2')} />
          </ListItem>
          <ListItem button onClick={() => handleLinkClick('/users3')}>
            <ListItemText primary={t('users3')} />
          </ListItem>
          <ListItem button onClick={() => handleLinkClick('/users4')}>
            <ListItemText primary={t('users4')} />
          </ListItem>
        </List>

        <Divider />

        <List>
          <ListItem button onClick={() => { handleLogout(); onClose(); }}>
            <ListItemText primary={t('logout')} />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default SidebarDrawer;
