import { call, put, takeLatest } from 'redux-saga/effects';
import { toast } from 'react-toastify';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure
} from './auth.slice';
import api from '../../../api/axios';


function* handleLogin(action) { 
    
  try {
    const res = yield call(api.post, `/api/auth/login`, action.payload);
    
    const { token, message } = res.data; 
    localStorage.setItem('token', token);
    const profileRes = yield call(api.get, `/api/auth/me`);
    const user = profileRes.data;

    yield put(loginSuccess({ token, user }));
    toast.success(message || 'Login successful');
  
    
  } catch (err) {
    yield put(loginFailure(err.response?.data?.message || 'Login failed'));
    toast.error(err.response?.data?.message || 'Login failed');
  } 
}

function* handleRegister(action) {
  try {
    const res = yield call(api.post, `/api/auth/register`, action.payload);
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
