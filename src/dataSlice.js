import { createSlice } from "@reduxjs/toolkit";

export const dataSlice = createSlice({
  name: "dataMasjid",
  initialState: [],
  reducers: {
    addBarang: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addBarang } = dataSlice.actions;
