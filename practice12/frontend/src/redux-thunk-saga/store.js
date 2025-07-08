import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/auth.thunk';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
