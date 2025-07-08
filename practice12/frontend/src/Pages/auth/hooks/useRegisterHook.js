import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import { registerThunk } from '../../../redux-thunk-saga/thunk/auth.thunk';
import { toast } from 'react-toastify';
import { useState } from 'react';

export const useRegisterHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(basicSchema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const { confirmPassword, ...userData } = data;
      const res = await dispatch(registerThunk(userData)).unwrap();
      toast.success(res.message);
      navigate('/login');
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    navigate, 
    loading 
  };
};
