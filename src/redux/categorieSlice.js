import { createSlice } from '@reduxjs/toolkit';

const initialState = ['All', 'Work', 'Personal', 'Shopping', 'gaming'];

const CalegorieSlice = createSlice({
  name: 'categorie',
  initialState,
  reducers: {
    addCategorie: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addCategorie } = CalegorieSlice.actions;
export default CalegorieSlice.reducer;
