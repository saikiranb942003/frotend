import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { store } from './redux/auth/auth.redux';

import Home from './Pages/Home';
import Register from './Pages/auth/screens/Register';
import Login from './Pages/auth/screens/Login';
import Profile from './Pages/user/screens/Profile';
import Users from './Pages/user/screens/Users';

import Navbar from './components/Navbar';
import MenuAppBar from './Pages/user';
import PrivateRoute from './routes/PrivateRoute';

const AppContent = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <Router>
      {isAuthenticated ? <MenuAppBar /> : <Navbar />}

      <div style={{ marginTop: '100px', padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} /> 
          
         <Route element={<PrivateRoute /> }>
         <Route path="/profile" element={<Profile />} />
         <Route path="/users" element={<Users /> }/>
         </Route>
        </Routes>
      </div>
    </Router>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
