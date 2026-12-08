
import { createSlice } from "@reduxjs/toolkit";

// Users feature ki initial state
const initialState = {
  users: [],
};

// Users Slice create kar rahe hain
const usersSlice = createSlice({
  // Slice ka naam
  name: "users",

  // Starting state
  initialState,

  // State ko update karne wale reducers
  reducers: {
    // Redux Store mein users ki complete list save karna
    setUsers: (state, action) => {
      state.users = action.payload;
    },

    // Naya user list mein add karna
    addUser: (state, action) => {
      state.users.push(action.payload);
    },

    // Existing user ka data update karna
    updateUser: (state, action) => {
      const updatedUser = action.payload;

      const index = state.users.findIndex(
        (user) => user.id === updatedUser.id
      );

      if (index !== -1) {
        state.users[index] = updatedUser;
      }
    },

    // User ko list se delete karna
    deleteUser: (state, action) => {
      state.users = state.users.filter(
        (user) => user.id !== action.payload
      );
    },
  },
});

// Actions export kar rahe hain
export const {
  setUsers,
  addUser,
  updateUser,
  deleteUser,
} = usersSlice.actions;

// Reducer export kar rahe hain
export default usersSlice.reducer;
