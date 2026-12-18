import { createSlice } from '@reduxjs/toolkit';
import { seedVenues, seedReviews, seedBookings } from '../data/mockData.js';

// Next free id for a list of items.
const nextId = (list) => (list.length ? Math.max(...list.map((x) => x.id)) + 1 : 1);

// Logged-in user: { name, role: 'customer' | 'admin' } or null.
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null },
  reducers: {
    login: (state, action) => { state.user = action.payload; },
    logout: (state) => { state.user = null; },
  },
});

const venuesSlice = createSlice({
  name: 'venues',
  initialState: { list: seedVenues },
  reducers: {
    addVenue: (state, action) => {
      state.list.push({ id: nextId(state.list), area: 'Muscat', address: 'Muscat', ...action.payload });
    },
    updateVenue: (state, action) => {
      const i = state.list.findIndex((v) => v.id === action.payload.id);
      if (i !== -1) state.list[i] = { ...state.list[i], ...action.payload };
    },
    deleteVenue: (state, action) => {
      state.list = state.list.filter((v) => v.id !== action.payload);
    },
  },
});

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState: { list: seedBookings },
  reducers: {
    addBooking: (state, action) => {
      state.list.push({ id: nextId(state.list), cancelled: false, ...action.payload });
    },
    updateBooking: (state, action) => {
      const i = state.list.findIndex((b) => b.id === action.payload.id);
      if (i !== -1) state.list[i] = { ...state.list[i], ...action.payload };
    },
    cancelBooking: (state, action) => {
      const b = state.list.find((x) => x.id === action.payload);
      if (b) b.cancelled = true;
    },
  },
});

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState: { list: seedReviews },
  reducers: {
    addReview: (state, action) => {
      state.list.push({ id: nextId(state.list), ...action.payload });
    },
  },
});

export const { login, logout } = authSlice.actions;
export const { addVenue, updateVenue, deleteVenue } = venuesSlice.actions;
export const { addBooking, updateBooking, cancelBooking } = bookingsSlice.actions;
export const { addReview } = reviewsSlice.actions;

export const reducers = {
  auth: authSlice.reducer,
  venues: venuesSlice.reducer,
  bookings: bookingsSlice.reducer,
  reviews: reviewsSlice.reducer,
};
