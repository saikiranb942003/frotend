import React from 'react';
import {
  Box,
  Typography,
  Avatar,
  Paper,
  CircularProgress,
  IconButton,
} from '@mui/material';
// import EditIcon from '@mui/icons-material/Edit';
import { getAvatarSrc } from '../../../utils/getAvatarSrc';
import { useProfile } from '../hooks/useProfile';
import EditProfile from '../../../components/common/EditProfile';

function Profile() {
  const { user, loading } = useProfile();
  const [editing, setEditing] = React.useState(false);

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
        {editing ? (
          <EditProfile user={user} onCancel={() => setEditing(false)} />
        ) : (
          <>
            <Typography variant="h5" color="text.secondary">
             Welcome to  Profile Page
            </Typography>

            <Box sx={{ position: 'relative', mt: 2 }}>
              <Avatar
                src={getAvatarSrc(user)}
                alt={user.username}
                sx={{ width: 120, height: 120, margin: '0 auto', mb: 2 }}
              />
            </Box>

            <Typography variant="h5">{user.username}</Typography>
            <Typography variant="body1" color="text.secondary" mt={1}>
              📧 {user.email}
            </Typography>
            <Typography variant="body1" color="text.secondary" mt={1}>
              📞 {user.phone}
            </Typography>
            <Typography variant="body1" color="text.secondary" mt={1}>
              Registered On: {' ' + new Date(user.createdAt).toLocaleDateString()}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <IconButton onClick={() => setEditing(true)} color="primary">
                <Typography>Edit</Typography>
              </IconButton>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
}

export default Profile;
