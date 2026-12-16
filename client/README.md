# SpotIn - Client (React)

Frontend of the CSSE4103 project. Customers find, book and review event venues in Muscat, and an admin manages the venues.

## Libraries

bootstrap and reactstrap (UI), react-icons, react-router-dom (pages), formik and yup (forms and validation),
@reduxjs/toolkit and react-redux (state), axios (calls to the Express server), moment (dates).

## Run

The server must be running first (see `server/README.md`).

```bash
cd client
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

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
- **Admin venue form**: "Use my current location" fills the latitude and longitude.
