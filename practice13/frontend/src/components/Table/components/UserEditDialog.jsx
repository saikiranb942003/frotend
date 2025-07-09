import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button
} from '@mui/material';
import { handleUpdate } from '@/network/services/user.service';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const UserEditDialog = ({ open, handleClose, userData, onUserUpdated }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (open && userData) {
      setFormData({
        username: userData.username || '',
        email: userData.email || '',
        phone: userData.phone || ''
      });
    }
  }, [open, userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (phone) => {
    setFormData((prev) => ({ ...prev, phone }));
  };

  const handleSubmit = async () => {
    await handleUpdate(userData.id, formData, onUserUpdated);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Edit User</DialogTitle>
      <DialogContent>
        <TextField
          margin="normal"
          label="Username"
          name="username"
          fullWidth
          value={formData.username}
          onChange={handleChange}
        />
        <TextField
          margin="normal"
          label="Email"
          name="email"
          type="email"
          fullWidth
          value={formData.email}
          onChange={handleChange}
        />
        <div style={{ marginTop: '16px' }}>
          <PhoneInput
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handlePhoneChange}
            inputStyle={{ width: '100%', height: '56px' }}
            containerStyle={{ marginTop: '8px' }}
            country={'in'}
            enableSearch
          />
        </div>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} color="error">Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Update</Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserEditDialog;
