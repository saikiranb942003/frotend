import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure
} from './auth.slice';
import { startLoading, stopLoading } from '../slices/uiSlice';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function* handleLogin(action) { 
    
  try {
    const res = yield call(axios.post, `${API_BASE_URL}/api/auth/login`, action.payload);
    
    const { token, message } = res.data;
    const user = {}; 

    yield put(loginSuccess({ token, user }));
    toast.success(message || 'Login successful');

    localStorage.setItem('token', token);
  } catch (err) {
    yield put(loginFailure(err.response?.data?.message || 'Login failed'));
    toast.error(err.response?.data?.message || 'Login failed');
  } finally {
    // yield put(stopLoading());
  }
}

function* handleRegister(action) {
  try {
    const res = yield call(axios.post, `${API_BASE_URL}/api/auth/register`, action.payload);
    yield put(registerSuccess());
    toast.success(res.data.message || 'Registration successful');
    if (action.meta?.navigate) {
      action.meta.navigate('/login');
    }
  } catch (err) {
    yield put(registerFailure(err.response?.data?.message || 'Registration failed'));
    toast.error(err.response?.data?.message || 'Registration failed');
  }
}

export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(registerRequest.type, handleRegister);
}
