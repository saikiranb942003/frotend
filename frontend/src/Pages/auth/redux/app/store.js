import {configureStore} from '@reduxjs/toolkit'; 
import authReducer from '../slices/authSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
    }
});

/* 
// redux store 
-> configureStore() : creates a redux store with default setup 
-> 




*/


