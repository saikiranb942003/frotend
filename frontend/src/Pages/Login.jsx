import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/authSlice';
import { useNavigate } from 'react-router-dom'; 
import { toast } from 'react-toastify';

import {
  Box,
  TextField,
  Button,
  Typography,
  
} from '@mui/material'; 
import axios from 'axios';


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password
      });

      localStorage.setItem('token', res.data.token);
      dispatch(login()); 
      toast.success(res.data.message);
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      if (error.response) {
        toast.error(error.response.data.error || 'Invalid credentials');
      } else {
        toast.error('Login failed');
      }
    }
  };

  return (
    <Box
      
      component="section"
      sx={{ width: '500px', textAlign: 'center', margin: '80px auto' }}
    >
      <Typography variant="h5" gutterBottom>
        Login
      </Typography>
      <form onSubmit={handleLogin}>
        <TextField
          fullWidth
          label="Email"
          type="email"
          variant="outlined"
          margin="normal"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ marginTop: 2 }}
        >
          Login
        </Button>
      </form>

      
      <Typography sx={{ marginTop: 2 }}>
        Not registered?{' '}
        <Button variant="text" onClick={() => navigate('/register')}>
          Register
        </Button>
      </Typography>
    </Box>
  );
}

export default Login;
