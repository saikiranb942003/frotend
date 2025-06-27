import React from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup'; 
import { basicSchema } from '../schemas/validation';
import { useNavigate } from 'react-router-dom';  
import axios from 'axios'; 
import { toast } from 'react-toastify';


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Register() {
  const navigate = useNavigate(); 

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ resolver: yupResolver(basicSchema) });

  const onSubmit = async (data) => {
    try {
      const { confirmPassword, ...userData } = data;

      const res = await axios.post(`${API_BASE_URL}/api/auth/register`, userData);

      toast.success(res.data.message);
      navigate('/login'); 
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.error || 'Registration failed.');
    }
  };

  return (
    <Box
      component="section"
      sx={{ width: '500px', textAlign: 'center', margin: '80px auto' }}
    >
      <h1>Registration Form</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          {...register('username')}
          error={!!errors.username}
          helperText={errors.username?.message}
        />
        <TextField
          fullWidth
          label="Email"
          type="email"
          margin="normal"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <TextField
          fullWidth
          label="Confirm Password"
          type="password"
          margin="normal"
          {...register('confirmPassword')}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />
        <Button
          variant="contained"
          fullWidth
          type="submit"
          sx={{ marginTop: '16px' }}
        >
          Register
        </Button>
      </form>

      <Typography sx={{ marginTop: 2 }}>
        Already registered?{' '}
        <Button variant="text" onClick={() => navigate('/login')}>
          Login
        </Button>
      </Typography>
    </Box>
  );
}
