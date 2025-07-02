import React from 'react';
import {
  Box,
  TextField,
  Button,
  Typography
} from '@mui/material';
import { useLoginHook } from '../hooks/useLoginHook';

function Login() {
  const {
    email,
    password,
    setEmail,
    setPassword,
    handleLogin,
  } = useLoginHook();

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
