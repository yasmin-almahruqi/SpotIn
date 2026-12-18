# SpotIn - Client (React)

<<<<<<< Updated upstream
Frontend of the CSSE4103 project. Customers find, book and review event venues in Muscat, and an admin manages the venues.

## Libraries

bootstrap and reactstrap (UI), react-icons, react-router-dom (pages), formik and yup (forms and validation),
@reduxjs/toolkit and react-redux (state), axios (calls to the Express server), moment (dates).

## Run

The server must be running first (see `server/README.md`).

```bash
cd client
=======
Frontend for the CSSE4103 project. All screens from the Figma prototype, using temporary sample data (no backend yet).

## Libraries

bootstrap, reactstrap (UI), react-icons, react-router-dom (pages), formik + yup (forms and validation),
react-redux + @reduxjs/toolkit (state), moment (dates), axios (`src/api.js`, used when the Express API is ready).

## Run

```bash
>>>>>>> Stashed changes
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

<<<<<<< Updated upstream
The client calls the server at `http://localhost:5000`. To use another address (for example after deployment),
copy `.env.example`, name the copy `.env` and change `VITE_API_URL`.

## Structure

| Folder / file | What it has |
|---|---|
| `src/pages` | one file per screen |
| `src/components` | navbar, layouts, venue card, text field, confirm popup |
| `src/features` | Redux slices with the async thunks: `authSlice`, `venueSlice`, `bookingSlice`, `reviewSlice` |
| `src/validations` | Yup schemas, one file for each form |
| `src/store.js` | the Redux store (`spotinStore`) |
| `src/constants.js` | facilities and event types |
| `src/utils.js` | distance in km (Haversine), hours and date formatting |

## Redux

| Slice | Async thunks (axios) | Sync reducers |
|---|---|---|
| authSlice | registerUser, loginUser, loginAdmin | logout, clearAuthError |
| venueSlice | fetchVenues, addVenue, editVenue, removeVenue | - |
| bookingSlice | fetchBookings, addBooking, editBooking, cancelBooking | - |
| reviewSlice | fetchReviews, addReview | - |

Each slice keeps its list, a `loading` flag (for the spinner) and an `error` message.
When the server refuses a request, the thunk returns the server's message with `rejectWithValue` and the page shows it.

## Location-Based Service

- **Nearby** page: `navigator.geolocation` gives the real position of the user, the distance to every venue is worked
  out with the Haversine formula, and the closest venues come first. If location is blocked, the page asks the user
  to allow it (no fixed coordinates are used).
- **Venue details**: the venue location is shown on an embedded Google map.
=======
- Customer: any email and password on the Login page (Register also works).
- Admin: open the "Admin login" link on the Login page, any email and password.

## Structure

- `src/pages` - one file per screen
- `src/components` - navbar, layouts, venue card, text field, confirm popup
- `src/store/slices.js` - Redux slices: auth, venues, bookings, reviews
- `src/data/mockData.js` - sample venues, reviews and bookings (will come from MongoDB)

## Next steps

1. Express API + MongoDB, with server-side validation (conflict, capacity, price, review rules, admin role)
2. Replace the sample data in the slices with axios calls (createAsyncThunk)
3. React Testing Library tests, Docker, deployment
>>>>>>> Stashed changes
