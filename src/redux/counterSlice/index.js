import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
  counter: 10,
  name: "suman",
  product: [
    { id: 1, title: "i-phone" },
    { id: 2, title: "onePlus" },
  ],
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value += 1;
      state.counter += 1;
    },
    decrement: (state) => {
      state.value -= 1;
      state.counter -= 1;
    },
    incrementBy20: (state) => {
      state.value += 20;
      state.counter += 20;
    },
  },
});

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementBy20 } = counterSlice.actions;

export default counterSlice.reducer;
