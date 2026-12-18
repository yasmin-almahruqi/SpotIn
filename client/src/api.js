import axios from 'axios';

// Axios instance for the Express backend (used from Step 5, when the API is ready).
export const api = axios.create({ baseURL: 'http://localhost:5000/api' });
