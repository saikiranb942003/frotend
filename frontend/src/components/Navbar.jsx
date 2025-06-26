import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import '../styles/Navbar.css';

const Navbar = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">MyApp</h1>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li> 
        
          {!isAuthenticated && <li><Link to="/register">Register</Link></li>}
          {!isAuthenticated && <li><Link to="/login">Login</Link></li>}
          {isAuthenticated && <li><Link to="/profile">Profile</Link></li>}
          {isAuthenticated && <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar; 

// 
/*
// 

-> useSelector : hook to access redux state 
-> useDispatch : hook to dispatch redux actions 
-> Link : navigates without reloading page 
*/




