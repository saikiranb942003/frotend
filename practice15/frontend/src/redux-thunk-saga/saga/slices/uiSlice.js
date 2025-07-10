import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { loading: false,
    rehydrating: true, 
   },
  reducers: {
    startLoading: (state) => { state.loading = true; },
    stopLoading: (state) => { state.loading = false; },
    setRehydrating: (state, action) => { state.rehydrating = action.payload; }, 
  },
});

export const { startLoading, stopLoading, setRehydrating  } = uiSlice.actions;
export default uiSlice.reducer;
