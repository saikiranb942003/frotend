import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Avatar,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import { useProfile } from '../../Pages/user/hooks/useProfile';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { getAvatarSrc } from '../../utils/getAvatarSrc';

function EditProfile({ user, onCancel }) {
  const { updateProfile } = useProfile();

  const [formData, setFormData] = useState({
    username: user.username,
    phone: user.phone,
  });
  const [selectedFile, setSelectedFile] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSave = async () => {
    try {
      await updateProfile({
        ...formData,
        profilePic: selectedFile,
      });
      onCancel();
    } catch (err) {
      console.error('Failed to save:', err);
    }
  };

  return (
    <>
      <Box sx={{ position: 'relative', mt: 2 }}>
        <Avatar
          src={
            selectedFile
              ? URL.createObjectURL(selectedFile)
              : getAvatarSrc(user)
          }
          alt={user.username}
          sx={{
            width: 120,
            height: 120,
            margin: '0 auto',
            mb: 2,
          }}
        />
        <Box>
          <Button variant="outlined" component="label" size="small">
            Upload Image
            <input type="file" hidden accept="image/*" onChange={handleFileChange} />
          </Button>
        </Box>
      </Box>

      <TextField
        label="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        fullWidth
        sx={{ mb: 2 }}
      />

      <PhoneInput
        country={'in'}
        value={formData.phone}
        onChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
        inputStyle={{ width: '100%' }}
        containerStyle={{ marginBottom: '16px' }}
      />

      <Box sx={{ mt: 2 }}>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          sx={{ mt: 1, mr: 1 }}
        >
          Save
        </Button>
        <Button
          variant="outlined"
          onClick={onCancel}
          sx={{ mt: 1 }}
        >
          Cancel
        </Button>
      </Box>
    </>
  );
}

export default EditProfile;
