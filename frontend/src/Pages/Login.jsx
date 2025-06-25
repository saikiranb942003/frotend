import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper
} from '@mui/material';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();
      if (res.ok) {
        localStorage.setItem('token', result.token);
        dispatch(login());
        navigate('/');
      } else {
        alert(result.error);
      }
    } catch (err) {
      console.error(err);
      alert('Login failed.');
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
