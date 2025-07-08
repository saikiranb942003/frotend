import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerRequest } from '../../../redux-thunk-saga/saga/auth/auth.slice';
import { useNavigate } from 'react-router-dom';
import { basicSchema } from '../schemas/validation';

export const useRegisterHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState(''); 
  
  const handleRegister = async (e) => {
    e.preventDefault();

    const formData = { username, email, password, confirmPassword };
    try {
      await basicSchema.validate(formData);
    } catch (err) {
      return alert(err.message);
    }

    const payload = { username, email, phone, password };
    dispatch(registerRequest({ ...payload, meta: { navigate } }));
  };

  return {
    username, setUsername,
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword, 
    phone, setPhone,
    handleRegister,
  };
};
