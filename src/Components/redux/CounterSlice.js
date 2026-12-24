import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
  name: "counter",

  initialState: 0,

  reducers: {
    increment: (state, action) => {
      return state + (action.payload || 1);
    },

    decrement: (state, action) => {
      return state - (action.payload || 1);
    },

    reset: () => {
      return 0;
    },
  },
});

export const { decrement, increment, reset } = CounterSlice.actions;

export const selectCount = (state) => state.counter;

export default CounterSlice.reducer;
