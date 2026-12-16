import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import "dotenv/config";

import userModel from "./models/userModel.js";
import venueModel from "./models/venueModel.js";
import bookingModel from "./models/bookingModel.js";
import reviewModel from "./models/reviewModel.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    try {
        console.log(`SpotIn server running on port ${PORT}`);
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected!");
    } catch (err) {
        console.log(err);
    }
});

// =========================================================
//                 HELPERS (business rules)
// =========================================================

const EVENT_TYPES = ["Wedding", "Meeting", "Conference", "Competition", "Birthday"];
const OPEN_HOUR = 8; // venues open at 8 AM
const CLOSE_HOUR = 23; // and close at 11 PM

// Today's date in Oman as "YYYY-MM-DD" (Oman is UTC+4), even if the server runs in another country.
const todayInOman = () => new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().slice(0, 10);

// "2026-12-20" -> the same day saved in MongoDB at 00:00 UTC
const dayOf = (date) => new Date(date).toISOString().slice(0, 10);

// Status of a booking: Cancelled, Completed (the day is over) or Upcoming
const bookingStatus = (b) => {
    if (b.cancelled) return "Cancelled";
    if (dayOf(b.date) < todayInOman()) return "Completed";
    return "Upcoming";
};

// Sends the error to the browser as { message }. The website shows this message to the user.
const sendError = (res, status, message) => res.status(status).send({ message });

// Every route ends here when something goes wrong.
const serverError = (res, err) => {
    console.log(err);
    if (err.name === "CastError") return sendError(res, 404, "Not found."); // the id is not a MongoDB id
    sendError(res, 500, "Something went wrong on the server. Please try again.");
};

// Checks a venue before it is saved. Returns the error message, or "" when everything is correct.
const checkVenue = (v) => {
    if (!v.name || !v.name.trim()) return "Please enter the venue name.";
    if (!v.area || !v.area.trim()) return "Please enter the area.";
    if (!v.address || !v.address.trim()) return "Please enter the address.";
    if (!(Number(v.pricePerHour) > 0)) return "The price per hour must be more than 0.";
    if (!Number.isInteger(Number(v.maxGuests)) || Number(v.maxGuests) < 1) return "Maximum guests must be a whole number, 1 or more.";
    if (!(Number(v.lat) >= -90 && Number(v.lat) <= 90)) return "Latitude must be between -90 and 90.";
    if (!(Number(v.lng) >= -180 && Number(v.lng) <= 180)) return "Longitude must be between -180 and 180.";
    return "";
};

// Checks a booking and the venue rules: date, opening hours, capacity and time conflict.
// ignoreId is the booking being edited, so it is not compared with itself.
const checkBooking = async (b, venue, ignoreId) => {
    if (!venue.available) return "This venue is not available for booking.";
    if (!EVENT_TYPES.includes(b.eventType)) return "Please choose an event type.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date) || isNaN(new Date(b.date))) return "Please choose the event date.";
    if (b.date < todayInOman()) return "The event date cannot be in the past.";

    const start = Number(b.startHour);
    const end = Number(b.endHour);
    if (!(start >= OPEN_HOUR && end <= CLOSE_HOUR)) return "Bookings are from 8 AM to 11 PM.";
    if (end <= start) return "The end time must be after the start time.";

    const guests = Number(b.guests);
    if (!Number.isInteger(guests) || guests < 1) return "Please enter the number of guests.";
    if (guests > venue.maxGuests) return `This venue allows up to ${venue.maxGuests} guests.`;

    // Two bookings overlap when each one starts before the other one ends.
    const where = {
        venueId: String(venue._id),
        date: new Date(b.date),
        cancelled: false,
        startHour: { $lt: end },
        endHour: { $gt: start }
    };
    if (ignoreId) where._id = { $ne: ignoreId };
    const conflict = await bookingModel.findOne(where);
    if (conflict) return "This venue is already booked at that time. Please choose another time.";

    return "";
};

// =========================================================
//                        USERS
// =========================================================

// What the website receives for a user (never the password).
const userInfo = (u) => ({ _id: u._id, name: u.name, email: u.email, role: u.role });

// POST /register - always creates a customer account
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !name.trim()) return sendError(res, 400, "Please enter your full name.");
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return sendError(res, 400, "Please enter a valid email.");
        if (!password || password.length < 8) return sendError(res, 400, "Password must be at least 8 characters.");

        const found = await userModel.findOne({ email: email.toLowerCase() });
        if (found) return sendError(res, 400, "This email is already registered.");

        const hashed = await bcrypt.hash(password, 10);
        const user = await userModel.create({ name: name.trim(), email: email.toLowerCase(), password: hashed, role: "customer" });
        res.send(userInfo(user));
    } catch (err) {
        serverError(res, err);
    }
});

// Login for both pages. The role must match the page (customer page or admin page).
const login = async (req, res, role) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email: (email || "").toLowerCase(), role });
        if (!user) return sendError(res, 400, "Invalid email or password.");

        const correct = await bcrypt.compare(password || "", user.password);
        if (!correct) return sendError(res, 400, "Invalid email or password.");

        res.send(userInfo(user));
    } catch (err) {
        serverError(res, err);
    }
};

// POST /login - customers
app.post("/login", (req, res) => login(req, res, "customer"));

// POST /admin/login - admins
app.post("/admin/login", (req, res) => login(req, res, "admin"));

// =========================================================
//                        VENUES
// =========================================================

// GET /venues - all venues, each one with its average rating from the reviews collection
app.get("/venues", async (req, res) => {
    try {
        const venues = await venueModel.find().sort({ name: 1 });
        const reviews = await reviewModel.find();

        const result = venues.map((v) => {
            const list = reviews.filter((r) => r.venueId === String(v._id));
            const sum = list.reduce((total, r) => total + r.stars, 0);
            return {
                ...v.toObject(),
                avgRating: list.length > 0 ? sum / list.length : null,
                reviewCount: list.length
            };
        });
        res.send(result);
    } catch (err) {
        serverError(res, err);
    }
});

// POST /venues - add a venue (admin)
app.post("/venues", async (req, res) => {
    try {
        const message = checkVenue(req.body);
        if (message) return sendError(res, 400, message);

        const newVenue = await venueModel.create(req.body);
        res.send(newVenue);
    } catch (err) {
        serverError(res, err);
    }
});

// PUT /venues/:id - edit a venue (admin)
app.put("/venues/:id", async (req, res) => {
    try {
        const message = checkVenue(req.body);
        if (message) return sendError(res, 400, message);

        const updated = await venueModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return sendError(res, 404, "Venue not found.");
        res.send(updated);
    } catch (err) {
        serverError(res, err);
    }
});

// DELETE /venues/:id - delete a venue (admin), only when it has no upcoming bookings
app.delete("/venues/:id", async (req, res) => {
    try {
        const upcoming = await bookingModel.findOne({
            venueId: req.params.id,
            cancelled: false,
            date: { $gte: new Date(todayInOman()) }
        });
        if (upcoming) {
            return sendError(res, 400, "This venue has upcoming bookings, so it cannot be deleted. Edit it and turn off availability instead.");
        }

        const deleted = await venueModel.findByIdAndDelete(req.params.id);
        if (!deleted) return sendError(res, 404, "Venue not found.");
        await reviewModel.deleteMany({ venueId: req.params.id });
        res.send(req.params.id);
    } catch (err) {
        serverError(res, err);
    }
});

// =========================================================
//                        BOOKINGS
// =========================================================

// GET /bookings/:userId - the bookings of one customer, newest first, each one with its status
app.get("/bookings/:userId", async (req, res) => {
    try {
        const bookings = await bookingModel.find({ userId: req.params.userId }).sort({ date: -1 });
        res.send(bookings.map((b) => ({ ...b.toObject(), status: bookingStatus(b) })));
    } catch (err) {
        serverError(res, err);
    }
});

// POST /bookings - book a venue. The total is worked out here, never taken from the browser.
app.post("/bookings", async (req, res) => {
    try {
        const venue = await venueModel.findById(req.body.venueId);
        if (!venue) return sendError(res, 404, "Venue not found.");

        const message = await checkBooking(req.body, venue);
        if (message) return sendError(res, 400, message);

        const hours = Number(req.body.endHour) - Number(req.body.startHour);
        const newBooking = await bookingModel.create({
            userId: req.body.userId,
            venueId: req.body.venueId,
            eventType: req.body.eventType,
            date: new Date(req.body.date),
            startHour: Number(req.body.startHour),
            endHour: Number(req.body.endHour),
            guests: Number(req.body.guests),
            total: hours * venue.pricePerHour
        });
        res.send(newBooking);
    } catch (err) {
        serverError(res, err);
    }
});

// PUT /bookings/:id - edit an upcoming booking
app.put("/bookings/:id", async (req, res) => {
    try {
        const booking = await bookingModel.findById(req.params.id);
        if (!booking) return sendError(res, 404, "Booking not found.");
        if (bookingStatus(booking) !== "Upcoming") return sendError(res, 400, "Only an upcoming booking can be changed.");

        const venue = await venueModel.findById(booking.venueId);
        if (!venue) return sendError(res, 404, "Venue not found.");

        const message = await checkBooking(req.body, venue, booking._id);
        if (message) return sendError(res, 400, message);

        const hours = Number(req.body.endHour) - Number(req.body.startHour);
        const updated = await bookingModel.findByIdAndUpdate(
            req.params.id,
            {
                eventType: req.body.eventType,
                date: new Date(req.body.date),
                startHour: Number(req.body.startHour),
                endHour: Number(req.body.endHour),
                guests: Number(req.body.guests),
                total: hours * venue.pricePerHour
            },
            { new: true }
        );
        res.send(updated);
    } catch (err) {
        serverError(res, err);
    }
});

// PUT /bookings/:id/cancel - cancel an upcoming booking (the record stays, the time becomes free)
app.put("/bookings/:id/cancel", async (req, res) => {
    try {
        const booking = await bookingModel.findById(req.params.id);
        if (!booking) return sendError(res, 404, "Booking not found.");
        if (bookingStatus(booking) !== "Upcoming") return sendError(res, 400, "Only an upcoming booking can be cancelled.");

        booking.cancelled = true;
        await booking.save();
        res.send(booking);
    } catch (err) {
        serverError(res, err);
    }
});

// =========================================================
//                        REVIEWS
// =========================================================

// GET /reviews/:venueId - the reviews of one venue, newest first
app.get("/reviews/:venueId", async (req, res) => {
    try {
        const reviews = await reviewModel.find({ venueId: req.params.venueId }).sort({ createdAt: -1 });
        res.send(reviews);
    } catch (err) {
        serverError(res, err);
    }
});

// POST /reviews - one review for each completed booking of the same customer
app.post("/reviews", async (req, res) => {
    try {
        const { venueId, userId, bookingId, name, stars, text, recommend } = req.body;

        const booking = await bookingModel.findById(bookingId);
        if (!booking || booking.userId !== userId || booking.venueId !== venueId) {
            return sendError(res, 404, "Booking not found.");
        }
        if (bookingStatus(booking) !== "Completed") return sendError(res, 400, "You can review a venue after your booking is completed.");

        const found = await reviewModel.findOne({ bookingId });
        if (found) return sendError(res, 400, "You have already reviewed this booking.");

        if (!Number.isInteger(stars) || stars < 1 || stars > 5) return sendError(res, 400, "The rating must be from 1 to 5.");
        if (!text || !text.trim()) return sendError(res, 400, "Please write your review.");
        if (text.length > 500) return sendError(res, 400, "The review can have up to 500 characters.");

        const newReview = await reviewModel.create({ venueId, userId, bookingId, name, stars, text: text.trim(), recommend: recommend === true });
        res.send(newReview);
    } catch (err) {
        serverError(res, err);
    }
});
