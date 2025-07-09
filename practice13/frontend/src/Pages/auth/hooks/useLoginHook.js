import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginThunk } from '../../../redux-thunk-saga/thunk/auth.thunk'; 
import { toast } from 'react-toastify';

export const useLoginHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); 
  const handleLogin = async (e) => {
    e.preventDefault(); 
    setLoading(true); 
    try {
      const res = await dispatch(loginThunk({ email, password })).unwrap();
      toast.success(res.message || 'Login successful');
      navigate('/');
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    password,
    setEmail,
    setPassword,
    handleLogin, 
    loading
  };
};
