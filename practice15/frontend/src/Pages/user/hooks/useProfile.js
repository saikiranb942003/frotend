import { useEffect, useState } from 'react';
import axios from 'axios';
import { updateProfileSuccess } from '../../../redux-thunk-saga/saga/auth/auth.slice';
import { useDispatch, useSelector } from 'react-redux';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useProfile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log('Fetched profile data:', res.data); 
      dispatch(updateProfileSuccess(res.data));
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const updateProfile = async (formData) => {
    try {
      const token = localStorage.getItem('token');
      const form = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          form.append(key, value);
        }
      });

      const res = await axios.put(`${API_BASE_URL}/api/auth/me`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      dispatch(updateProfileSuccess(res.data));
      return res.data;
    } catch (err) {
      console.error('Failed to update profile:', err);
      throw err;
    }
  };

  return { user, loading, fetchProfile, updateProfile };
}
