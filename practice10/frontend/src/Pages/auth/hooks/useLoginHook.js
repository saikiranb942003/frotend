import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginThunk } from '@/redux/auth/auth.thunk'; 
import { toast } from 'react-toastify';

export const useLoginHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await dispatch(loginThunk({ email, password })).unwrap();
      toast.success(res.message || 'Login successful');
      navigate('/');
    } catch (error) {
      toast.error(error);
    }
  };

  return {
    email,
    password,
    setEmail,
    setPassword,
    handleLogin,
  };
};
