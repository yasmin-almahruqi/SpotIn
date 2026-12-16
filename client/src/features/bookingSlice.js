import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const serverMessage = (err) => (err.response ? err.response.data.message : "Cannot reach the server.");

// R: the bookings of one customer (each one comes with its status, worked out by the server)
export const fetchBookings = createAsyncThunk("booking/fetchBookings", async (userId, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${URL}/bookings/${userId}`);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// C: book a venue. The server checks the data, the time conflict and works out the total.
export const addBooking = createAsyncThunk("booking/addBooking", async (newBooking, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${URL}/bookings`, newBooking);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// U: edit a booking
export const editBooking = createAsyncThunk("booking/editBooking", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await axios.put(`${URL}/bookings/${id}`, data);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// U: cancel a booking (the record stays, with cancelled = true)
export const cancelBooking = createAsyncThunk("booking/cancelBooking", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.put(`${URL}/bookings/${id}/cancel`);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bookings: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default bookingSlice.reducer;
