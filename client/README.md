# SpotIn - Client (React)

Frontend for the CSSE4103 project. All screens from the Figma prototype, using temporary sample data (no backend yet).

## Libraries

bootstrap, reactstrap (UI), react-icons, react-router-dom (pages), formik + yup (forms and validation),
react-redux + @reduxjs/toolkit (state), moment (dates), axios (`src/api.js`, used when the Express API is ready).

## Run

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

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
