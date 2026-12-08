
import { configureStore } from "@reduxjs/toolkit";

// Users Slice ka reducer import
import usersReducer from "../features/users/usersSlice";

// Central Redux Store
export const store = configureStore({
  reducer: {
    // Redux Store mein users naam ka state section
    users: usersReducer,
  },
});
