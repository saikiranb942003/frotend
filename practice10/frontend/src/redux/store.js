import {configureStore} from '@reduxjs/toolkit'; 
import authReducer from './auth/auth.slice';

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


