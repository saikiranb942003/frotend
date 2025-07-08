import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginRequest } from '../../../redux-thunk-saga/saga/auth/auth.slice';

export const useLoginHook = () => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
 

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginRequest({ email, password }));
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
  };
};
