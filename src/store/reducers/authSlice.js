import { createSelector, createSlice } from "@reduxjs/toolkit";

// Create a Redux slice named 'auth' to manage authentication-related state
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('user')),   // Holds the current authenticated user information
    token: localStorage.getItem('token'),  // Holds the authentication token
  },
  reducers: {
    // Reducer function to set user credentials in the state
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      state.user = user;
      state.token = token;
    },
    // Reducer function to log out by clearing user and token in the state
    logOut: (state, action) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      window.location.href = '/';
    }
  }
});

// Export the action creators for 'setCredentials' and 'logOut'
export const { setCredentials, logOut } = authSlice.actions;

// Export the reducer function for the 'auth' slice
export default authSlice.reducer;

// Selector function to get the current authenticated user from the state
export const selectCurrentUser = (state) => state.auth.user;

// Selector function to get the current authentication token from the state
export const selectCurrentToken = (state) => state.auth.token;

export const memoizedUserSelector = createSelector(
  (state) => state.auth.user,
  (user) => user
);