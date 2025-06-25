// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { logout } from '../features/authSlice';
// import AccountCircle from '@mui/icons-material/AccountCircle';
// import Menu from '@mui/material/Menu';
// import MenuItem from '@mui/material/MenuItem';
// import IconButton from '@mui/material/IconButton';
// import '../components/Navbar.css'; 


// const MenuAppBar = () => {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [anchorEl, setAnchorEl] = React.useState(null);

//   const handleMenu = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleNavigate = (path) => {
//     navigate(path);
//     setAnchorEl(null);
//   };

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate('/login');
//     setAnchorEl(null);
//   };

 
//   if (!isAuthenticated) return null;

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         <h1 className="logo">MyApp</h1>
//         <ul className="nav-links">
          
//           <li>
//             <IconButton
//               size="large"
//               edge="end"
//               color="inherit"
//               onClick={handleMenu}
//               style={{ color: '#fff' }}
//             >
//               <AccountCircle />
//             </IconButton>
//             <Menu
//               id="account-menu"
//               anchorEl={anchorEl}
//               open={Boolean(anchorEl)}
//               onClose={() => setAnchorEl(null)}
//               anchorOrigin={{
//                 vertical: 'bottom',
//                 horizontal: 'right'
//               }}
//               transformOrigin={{
//                 vertical: 'top',
//                 horizontal: 'right'
//               }}
//             >
//               <MenuItem onClick={() => handleNavigate('/')}>Home</MenuItem>
//               <MenuItem onClick={() => handleNavigate('/profile')}>Profile</MenuItem>
//               <MenuItem onClick={() => handleNavigate('/users')}>Users</MenuItem>
//               <MenuItem onClick={handleLogout}>Logout</MenuItem>
//             </Menu>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default MenuAppBar;  

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import '../components/Navbar.css';

const MenuAppBar = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    setAnchorEl(null);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>MyApp</h1>
        <ul className="nav-links">
          {isAuthenticated && (
            <li>
              <IconButton
                size="large"
                edge="end"
                color="inherit"
                onClick={handleMenu}
                style={{ color: '#fff' }}
              >
                <AccountCircle />
              </IconButton>
            </li>
          )}
        </ul>
      </div>

      {/* Profile dropdown only visible if authenticated */}
      <Menu
        id="account-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <MenuItem onClick={() => handleNavigate('/')}>Home</MenuItem>
        <MenuItem onClick={() => handleNavigate('/profile')}>Profile</MenuItem>
        <MenuItem onClick={() => handleNavigate('/users')}>Users</MenuItem>
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    </nav>
  );
};

export default MenuAppBar;

