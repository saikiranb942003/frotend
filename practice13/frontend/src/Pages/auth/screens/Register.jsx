import React, { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import Loader from '../../../components/common/Loader';
import { useRegisterForm } from '../saga-hooks/useRegisterForm';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import PublicIcon from '@mui/icons-material/Public';  
// import  './styles/Register.css'; 

export default function Register() {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, onSubmit } = useRegisterForm();

  const { loading } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [countrySelected, setCountrySelected] = useState(false);
  
  const handleGlobeClick = () => {
    setCountrySelected(true);
  }; 

  return (
    <Box sx={{ width: '500px', textAlign: 'center', margin: '80px auto' }}>
      <Typography variant="h5">Register</Typography>

      {loading ? (
        <Loader />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth label="Username" margin="normal"
            {...register('username')}
            error={!!errors.username}
            helperText={errors.username?.message}
          />
          <TextField
            fullWidth label="Email" type="email" margin="normal"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
          /> 

         <Box sx={{ position: 'relative' }}>
            <PhoneInput
              placeholder="enter your phone number"
              inputStyle={{ width: '100%', marginTop: '16px', height: '56px' }}
              containerStyle={{ marginTop: '8px' }}
              onChange={(phone) => {
                setValue('phone', phone, { shouldValidate: true }); 
                 if(!countrySelected) setCountrySelected(true);
              }}
              onCountryChange={() => setCountrySelected(true)}
              containerClass={`phone-input ${countrySelected ? 'country-selected' : ''}`}
            />

            {!countrySelected && (
              <div
                onClick={handleGlobeClick}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '24px',
                  height: '24px',
                  cursor: 'pointer',
                  zIndex: 10,
                }}
              >
                <img
                  src="/icons/globe.svg"
                  alt="globe"
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                />
              </div>
            )}
          </Box>

          <TextField
            fullWidth label="Password" type="password" margin="normal"
            {...register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <TextField
            fullWidth label="Confirm Password" type="password" margin="normal"
            {...register('confirmPassword')}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }} disabled={isSubmitting}>
            Register
          </Button>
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
