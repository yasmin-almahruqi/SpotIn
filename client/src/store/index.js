import { configureStore } from '@reduxjs/toolkit';
import { reducers } from './slices.js';

export const store = configureStore({ reducer: reducers });
