import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerRequest } from '../../../redux-thunk-saga/saga/auth/auth.slice';

export const useRegisterForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const form = useForm({
    resolver: yupResolver(basicSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
    },
  });

  const onSubmit = (values) => {
    const { username, email, password, phone } = values;
    dispatch(registerRequest({ username, email, phone, password, meta: { navigate } }));
  };

  return { ...form, onSubmit };
};
