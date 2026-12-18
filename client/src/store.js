import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice.js';
import venueReducer from './features/venueSlice.js';
import bookingReducer from './features/bookingSlice.js';
import reviewReducer from './features/reviewSlice.js';

export const spotinStore = configureStore({
  reducer: {
    auth: authReducer,
    venue: venueReducer,
    booking: bookingReducer,
    review: reviewReducer,
  },
});
