import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// The error message sent by the server, or a general one when the server cannot be reached.
const serverMessage = (err) => (err.response ? err.response.data.message : 'Cannot reach the server.');

export const registerUser = createAsyncThunk('auth/registerUser', async (newUser, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${URL}/register`, newUser);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

export const loginUser = createAsyncThunk('auth/loginUser', async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${URL}/login`, data);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

export const loginAdmin = createAsyncThunk('auth/loginAdmin', async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${URL}/admin/login`, data);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// The logged-in user is also kept in localStorage, so a page refresh does not log the user out.
const savedUser = JSON.parse(localStorage.getItem('user'));

// Register and the two logins answer the same way, so they share these three functions.
const startLoading = (state) => {
  state.loading = true;
  state.error = null;
};
const saveUser = (state, action) => {
  state.loading = false;
  state.user = action.payload; // { _id, name, email, role }
  localStorage.setItem('user', JSON.stringify(action.payload));
};
const showError = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('user');
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, startLoading)
      .addCase(registerUser.fulfilled, saveUser)
      .addCase(registerUser.rejected, showError)
      .addCase(loginUser.pending, startLoading)
      .addCase(loginUser.fulfilled, saveUser)
      .addCase(loginUser.rejected, showError)
      .addCase(loginAdmin.pending, startLoading)
      .addCase(loginAdmin.fulfilled, saveUser)
      .addCase(loginAdmin.rejected, showError);
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
