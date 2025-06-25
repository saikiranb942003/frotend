import React from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup'; 
import { basicSchema } from '../schemas/validation';
import { useNavigate } from 'react-router-dom';  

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

      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      const result = await res.json();
      if (res.ok) {
        alert(result.message);
        navigate('/login'); 
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Registration failed.');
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
