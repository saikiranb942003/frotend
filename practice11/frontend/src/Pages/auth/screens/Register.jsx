import React from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import Loader from '../../../components/common/Loader';
import { useRegisterHook } from '../saga-hooks/useRegisterHook';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const {
    username, setUsername,
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    handleRegister
  } = useRegisterHook();

  const { loading } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  return (
    <Box sx={{ width: '500px', textAlign: 'center', margin: '80px auto' }}>
      <Typography variant="h5">Register</Typography>

      {loading ? (
        <Loader />
      ) : (
        <form onSubmit={handleRegister}>
          <TextField fullWidth label="Username" margin="normal"
            value={username} onChange={(e) => setUsername(e.target.value)}
          />
          <TextField fullWidth label="Email" type="email" margin="normal"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <TextField fullWidth label="Password" type="password" margin="normal"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <TextField fullWidth label="Confirm Password" type="password" margin="normal"
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Register</Button>
        </form>
      )}

      <Typography sx={{ mt: 2 }}>
        Already registered?{' '}
        <Button variant="text" onClick={() => navigate('/login')}>
          Login
        </Button>
      </Typography>
    </Box>
  );
}
