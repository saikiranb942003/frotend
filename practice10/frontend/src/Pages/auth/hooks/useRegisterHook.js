import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const useRegisterHook = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(basicSchema) });

  const onSubmit = async (data) => {
    try {
      const { confirmPassword, ...userData } = data;

      const res = await axios.post(`${API_BASE_URL}/api/auth/register`, userData);
      toast.success(res.data.message);
      navigate('/login');
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.error || 'Registration failed.');
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    navigate,
  };
};
