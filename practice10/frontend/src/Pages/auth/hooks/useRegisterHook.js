import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import { registerThunk } from '@/redux/auth/auth.thunk';
import { toast } from 'react-toastify';

export const useRegisterHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(basicSchema) });

  const onSubmit = async (data) => {
    try {
      const { confirmPassword, ...userData } = data;
      const res = await dispatch(registerThunk(userData)).unwrap();
      toast.success(res.message);
      navigate('/login');
    } catch (error) {
      toast.error(error);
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
