import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './redux-thunk-saga/saga/store';
import { restoreToken } from './redux-thunk-saga/saga/auth/auth.slice';

import Home from './Pages/Home';
import Register from './Pages/auth/screens/Register';
import Login from './Pages/auth/screens/Login';
import Profile from './Pages/user/screens/Profile';
import Users1 from './Pages/user/screens/user-screens/Users1';
import Users2 from './Pages/user/screens/user-screens/Users2';
import Users3 from './Pages/user/screens/user-screens/Users3';
import Users4 from './Pages/user/screens/user-screens/Users4';
import Navbar from './components/Navbar';
import MenuAppBar from './Pages/user';
import PrivateRoute from './routes/PrivateRoute'; 
import Loader from './components/common/Loader'; 
import ErrorBoundary from './components/common/ErrorBoundary';

const AppContent = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch(); 
  const loading = useSelector((state) => state.ui.loading);
  if(loading) return <Loader />;
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(restoreToken(token));
    }
  }, [dispatch]);

  return (
    <Router> 
      <ErrorBoundary>
      {isAuthenticated ? <MenuAppBar /> : <Navbar />}

      <div style={{ marginTop: '100px', padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route element={<PrivateRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/users1" element={<Users1 />} />
            <Route path="/users2" element={<Users2 />} />
            <Route path="/users3" element={<Users3 />} />
            <Route path="/users4" element={<Users4 />} />
          </Route>
        </Routes>
      </div> 
      </ErrorBoundary>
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
