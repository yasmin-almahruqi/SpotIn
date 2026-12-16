import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const serverMessage = (err) => (err.response ? err.response.data.message : "Cannot reach the server.");

// R: all venues (each one comes with avgRating and reviewCount, worked out by the server)
export const fetchVenues = createAsyncThunk("venue/fetchVenues", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${URL}/venues`);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// C: add a venue (admin)
export const addVenue = createAsyncThunk("venue/addVenue", async (newVenue, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${URL}/venues`, newVenue);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// U: edit a venue (admin). The id goes in the address and the new data in the body.
export const editVenue = createAsyncThunk("venue/editVenue", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await axios.put(`${URL}/venues/${id}`, data);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// D: delete a venue (admin)
export const removeVenue = createAsyncThunk("venue/removeVenue", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.delete(`${URL}/venues/${id}`);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// Add, edit and delete have no addCase: after they finish, the page loads the list again with fetchVenues.
const venueSlice = createSlice({
  name: "venue",
  initialState: {
    venues: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVenues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVenues.fulfilled, (state, action) => {
        state.loading = false;
        state.venues = action.payload;
      })
      .addCase(fetchVenues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default venueSlice.reducer;
