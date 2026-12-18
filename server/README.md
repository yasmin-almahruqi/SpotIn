# SpotIn - Server (Express + MongoDB)

REST API of the CSSE4103 project. It checks every request and does the business rules
(price, time conflict, capacity, booking status, average rating) before anything is saved.

## Run

```bash
cd server
npm install
npm run seed   # first time only: deletes the four collections and adds the sample data
npm run dev    # http://localhost:5000
```

Before running, copy `.env.example`, name the copy `.env` and fill in `MONGO_URI` and `SEED_PASSWORD`.

Sample accounts after `npm run seed` (the password is `SEED_PASSWORD` from `.env`):

| Role | Email |
|---|---|
| Admin (Admin login page) | admin@spotin.com |
| Customers | fatma@example.com, khalid@example.com, salim@example.com, aisha@example.com |

## Collections

| Collection | Documents | Text | Number | Boolean | Date |
|---|---|---|---|---|---|
| venues | 6 | name, area, address, description | pricePerHour, maxGuests, lat, lng | available | createdAt |
| bookings | 10 | eventType | startHour, endHour, guests, total | cancelled | date, createdAt |
| reviews | 6 | name, text | stars | recommend | createdAt |

The `users` collection holds the accounts. Passwords are saved as bcrypt hashes.

## API

| Method | Address | What it does |
|---|---|---|
| POST | /register | create a customer account |
| POST | /login | customer login |
| POST | /admin/login | admin login |
| GET | /venues | all venues with their average rating |
| POST | /venues | add a venue |
| PUT | /venues/:id | edit a venue |
| DELETE | /venues/:id | delete a venue (not while it has upcoming bookings) |
| GET | /bookings/:userId | the bookings of one customer, with their status |
| POST | /bookings | book a venue |
| PUT | /bookings/:id | edit an upcoming booking |
| PUT | /bookings/:id/cancel | cancel an upcoming booking |
| GET | /reviews/:venueId | the reviews of one venue |
| POST | /reviews | review a completed booking |

When the data is wrong the server answers with status 400 and `{ message }`, and the website shows the message.

## Server-side validation and business logic (in `index.js`)

- **Total price** = hours x price per hour. It is worked out on the server; a price sent by the browser is ignored.
- **Booking checks**: the venue is available, the date is not in the past, the time is between 8 AM and 11 PM,
  the end is after the start, the guests are not more than the venue allows, and the time does not overlap
  another booking of the same venue on the same day.
- **Booking status**: Cancelled, Completed (the day is over) or Upcoming. Only upcoming bookings can be edited or cancelled.
- **Reviews**: only for a completed booking of the same customer, and only one review for each booking.
- **Average rating** of every venue is worked out from the reviews collection.
- **Venues** cannot be deleted while they have upcoming bookings.
