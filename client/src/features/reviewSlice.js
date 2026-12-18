import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const serverMessage = (err) => (err.response ? err.response.data.message : 'Cannot reach the server.');

// R: the reviews of one venue
export const fetchReviews = createAsyncThunk('review/fetchReviews', async (venueId, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${URL}/reviews/${venueId}`);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

// C: add a review
export const addReview = createAsyncThunk('review/addReview', async (newReview, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${URL}/reviews`, newReview);
    return res.data;
  } catch (err) {
    console.log(err);
    return rejectWithValue(serverMessage(err));
  }
});

const reviewSlice = createSlice({
  name: 'review',
  initialState: {
    reviews: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.reviews = []; // do not show the reviews of the previous venue while loading
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default reviewSlice.reducer;
