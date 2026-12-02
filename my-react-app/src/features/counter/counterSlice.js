
import { createSlice } from "@reduxjs/toolkit";

// Counter ki initial state define kar rahe hain
const initialState = {
  value: 0
};

// Counter ke liye slice create kar rahe hain
const counterSlice = createSlice({
  // Slice ka naam define kar rahe hain
  name: "counter",

  // Counter ki starting value set kar rahe hain
  initialState,

  // Yahan state update karne ke functions likhenge
  reducers: {
    // Counter ki value 1 se increase karne ke liye
    increment: (state) => {
      state.value += 1;
    },

    // Counter ki value 1 se decrease karne ke liye
    decrement: (state) => {
      state.value -= 1;
    },

    // Counter mein apni pasand ki value add karne ke liye
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },

    // Counter ko dobara zero karne ke liye
    reset: (state) => {
      state.value = 0;
    }
  }
});

// Actions ko export kar rahe hain taaki components inhe dispatch kar saken
export const {
  increment,
  decrement,
  incrementByAmount,
  reset
} = counterSlice.actions;

// Reducer ko export kar rahe hain taaki Store ise use kar sake
export default counterSlice.reducer;
