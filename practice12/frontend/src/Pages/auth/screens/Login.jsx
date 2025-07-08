import React, { useEffect } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import Loader from '../../../components/common/Loader';
import { useLoginHook } from '../saga-hooks/useLoginHook';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { startLoading, stopLoading } from '../../../redux-thunk-saga/saga/slices/uiSlice';
import { useDispatch } from 'react-redux';
function Login() { 
  const dispatch = useDispatch();
  const {
    email, setEmail,
    password, setPassword,
    handleLogin,
  } = useLoginHook();

  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => { 
    // dispatch(startLoading());
    if (isAuthenticated) {
      navigate('/');
    } 

    // dispatch(stopLoading());
  }, [isAuthenticated, navigate]);

  return (
    <Box sx={{ width: '500px', textAlign: 'center', margin: '80px auto' }}>
      <Typography variant="h5">Login</Typography>

      {loading ? (
        <Loader />
      ) : (
        <form onSubmit={handleLogin}>
          <TextField
            fullWidth label="Email" type="email" margin="normal"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth label="Password" type="password" margin="normal"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Login
          </Button>
        </form>
      )}

      <Typography sx={{ mt: 2 }}>
        Not registered?{' '}
        <Button variant="text" onClick={() => navigate('/register')}>
          Register
        </Button>
      </Typography>
    </Box>
  );
}

export default Login;
