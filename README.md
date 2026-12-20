# SpotIn - Venue Booking App

CSSE4103 Full Stack Web Development - Course Project

SpotIn helps people in Muscat find, compare and book venues for weddings, meetings, conferences, competitions and birthdays.
Customers book venues and review them after the event. An admin manages the venues.

## Links

| What | Link |
|---|---|
| Live website | https://spotin-client.onrender.com |
| Live API | https://spotin-server.onrender.com/venues |
| Repository | https://github.com/yasmin-almahruqi/SpotIn |

The API runs on Render's free plan. After 15 minutes without visits it sleeps, so the first page can take about a minute to load.

## Team

| Student | Role |
|---|---|
| Yasmin Al Mahruqi | Frontend and Redux: React screens, Redux async thunks, Location-Based Service, tests |
| Fatma Al-Maini | Backend and Database: Express API, MongoDB, server-side validation, Docker |

## Stack

- **Client:** React (Vite), React Router, Redux Toolkit, Reactstrap, Formik + Yup, Axios, Moment
- **Server:** Node.js, Express, Mongoose, bcrypt, dotenv
- **Database:** MongoDB Atlas (collections: users, venues, bookings, reviews)
- **Testing:** Vitest + React Testing Library
- **Deployment:** Docker (docker compose) and Render

## Main features

- Register, log in, admin log in (passwords saved as bcrypt hashes)
- Venues: list, search from the navbar, details with an embedded Google map
- **Nearby (Location-Based Service):** the browser gives the real position of the user and the venues are sorted from the closest
- Bookings: book, edit, cancel; the server checks the date, opening hours, capacity and time conflicts, and works out the total price
- Reviews: one review for each completed booking; the server works out the average rating
- Admin: add, edit and delete venues
- About the Developers page

## Run on your computer

1. Create `server/.env` from `server/.env.example` and put the MongoDB Atlas link in `MONGO_URI`.
2. Start the server:
   ```bash
   cd server
   npm install
   npm run seed   # first time only: adds the sample data (deletes what is there)
   npm run dev    # http://localhost:5000
   ```
3. Start the client in a second terminal:
   ```bash
   cd client
   npm install
   npm run dev    # http://localhost:5173
   ```

## Run with Docker

Docker Desktop must be open and show "Engine running". `server/.env` must exist (step 1 above).

```bash
docker compose up -d --build   # build the images and start both containers
docker compose ps              # spotin-server and spotin-client should be running
docker compose logs server     # should show "DB Connected!"
```

- Website: http://localhost:8080
- API: http://localhost:5000/venues

After changing the code, run `docker compose up -d --build` again. To stop: `docker compose down`.

## Tests

```bash
cd client
npm run test:run
```

7 tests in 3 files: the login form and its Yup messages, the venue card, and the distance used by the Nearby page.

## More details

- `client/README.md` - pages, Redux slices and the Location-Based Service
- `server/README.md` - API routes, collections and the server-side rules
