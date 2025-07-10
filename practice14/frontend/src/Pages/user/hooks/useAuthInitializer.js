import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { loginSuccess, logout} from '../../../redux-thunk-saga/saga/auth/auth.slice';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useAuthInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      dispatch(logout());
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        dispatch(loginSuccess({ token, user: res.data }));
      } catch (err) {
        console.error('Failed to restore session', err);
        localStorage.removeItem('token');
        dispatch(logout());
      }
    };

    fetchUser();
  }, [dispatch]);
}
