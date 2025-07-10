import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux-thunk-saga/saga/auth/auth.slice';
import './styles/Navbar.css'; 
import { useTranslation } from '../../../node_modules/react-i18next';

const Navbar = () => { 
  const {t, i18n } = useTranslation(); 

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  }; 

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang); 
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">{t('MyApp')}</h1>

        <ul className="nav-links">
          <li><Link to="/">{t('home')}</Link></li> 
          {!isAuthenticated && <li><Link to="/register">{t('register')}</Link></li>}
          {!isAuthenticated && <li><Link to="/login">{t('login')}</Link></li>}
          {isAuthenticated && <li><Link to="/profile">{t('profile')}</Link></li>}
          {isAuthenticated && <li><button onClick={handleLogout} className="logout-btn">{t('logout')}</button></li>}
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




