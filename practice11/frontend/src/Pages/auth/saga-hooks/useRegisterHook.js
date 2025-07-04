import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerRequest } from '../../../redux-thunk-saga/saga/auth/auth.slice';
import { useNavigate } from 'react-router-dom';

export const useRegisterHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return alert("Passwords do not match!");
    }

    const payload = { username, email, password };
    dispatch(registerRequest({ ...payload, meta: { navigate } }));
  };

  return {
    username, setUsername,
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    handleRegister,
  };
};
