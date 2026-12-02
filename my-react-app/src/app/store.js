
import { configureStore } from "@reduxjs/toolkit";

// Counter slice ka reducer import kar rahe hain
import counterReducer from "../features/counter/counterSlice";

// Application ka central Redux Store create kar rahe hain
export const store = configureStore({
  // Application ke saare feature reducers yahan register honge
  reducer: {
    // Counter reducer ko counter naam ke section mein register kiya
    counter: counterReducer
  }
});
