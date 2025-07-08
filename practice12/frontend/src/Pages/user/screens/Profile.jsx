import React, { useEffect, useState } from 'react';
import { Box, Typography, Avatar, Paper, CircularProgress } from '@mui/material';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return (
      <Box sx={{ textAlign: 'center', mt: 10 }}>
        <Typography variant="h6" color="error">
          Failed to load profile. Please try again.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center', width: 400 }}> 
      <Typography variant="h5" color='text.secondary'>Welcome to Profile Page</Typography> <br></br>
        <Avatar
          src={user.profilePic || `https://i.pravatar.cc/150?u=${user.email}`}
          alt={user.username}
          sx={{ width: 120, height: 120, margin: '0 auto', mb: 2 }}
        /> 
        
        <Typography variant="h5">{user.username}</Typography>
        <Typography variant="body1" color="text.secondary" mt={1}>
          📧 {user.email}
        </Typography>
        <Typography variant="body1" color="text.secondary" mt={1}>
          📞 {user.phone}
        </Typography>  
        <Typography variant="body1" color="text.secondary" mt={1}>
        Registered On:  {' '+new Date(user.createdAt).toLocaleDateString()}
        </Typography> 
        
      </Paper>
    </Box>
  );
}

export default Profile;
