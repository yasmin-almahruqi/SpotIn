// Fills the database with sample data:  npm run seed
// Careful: it deletes everything in the four collections first, then adds the sample data again.
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import "dotenv/config";

import userModel from "./models/userModel.js";
import venueModel from "./models/venueModel.js";
import bookingModel from "./models/bookingModel.js";
import reviewModel from "./models/reviewModel.js";

if (!process.env.SEED_PASSWORD || process.env.SEED_PASSWORD.length < 8) {
    console.log("Please put SEED_PASSWORD (8 characters or more) in the .env file.");
    process.exit();
}

// "YYYY-MM-DD" that is the given number of days from today in Oman (minus = in the past)
const day = (days) => {
    const d = new Date(Date.now() + 4 * 60 * 60 * 1000);
    d.setUTCDate(d.getUTCDate() + days);
    return new Date(d.toISOString().slice(0, 10));
};

try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connected!");

    await userModel.deleteMany();
    await venueModel.deleteMany();
    await bookingModel.deleteMany();
    await reviewModel.deleteMany();

    // ---------- users ----------
    const password = await bcrypt.hash(process.env.SEED_PASSWORD, 10);
    await userModel.create({ name: "Admin", email: "admin@spotin.com", password, role: "admin" });
    const users = await userModel.insertMany([
        { name: "Fatma Al-Harthy", email: "fatma@example.com", password },
        { name: "Khalid Al-Saadi", email: "khalid@example.com", password },
        { name: "Salim Al-Rashdi", email: "salim@example.com", password },
        { name: "Aisha Al-Lawati", email: "aisha@example.com", password }
    ]);

    // ---------- venues ----------
    const venues = await venueModel.insertMany([
        { name: "Al Bustan Grand Hall", area: "Al Bustan", address: "Al Bustan, Muscat", description: "A spacious, elegant hall with a stage, modern lighting and a catering area. Ideal for weddings and large events.", pricePerHour: 120, maxGuests: 500, lat: 23.5287, lng: 58.6439, facilities: ["Parking", "Wi-Fi", "Catering", "Air conditioning"], decoration: true },
        { name: "Seeb Conference Center", area: "Seeb", address: "Al Seeb, Muscat", description: "A modern conference center with a projector, fast internet and comfortable seats for meetings and talks.", pricePerHour: 80, maxGuests: 300, lat: 23.6703, lng: 58.1891, facilities: ["Parking", "Wi-Fi", "Air conditioning"], decoration: false },
        { name: "Qurum Meeting Suite", area: "Qurum", address: "Qurum, Muscat", description: "A small and quiet meeting room for teams and interviews.", pricePerHour: 25, maxGuests: 40, lat: 23.6089, lng: 58.47, facilities: ["Wi-Fi", "Air conditioning"], decoration: false },
        { name: "Mawaleh Event Arena", area: "Mawaleh", address: "Al Mawaleh, Muscat", description: "A very large hall for competitions, exhibitions and big events.", pricePerHour: 150, maxGuests: 800, lat: 23.61, lng: 58.24, facilities: ["Parking", "Catering", "Air conditioning"], decoration: true },
        { name: "Azaiba Banquet Hall", area: "Azaiba", address: "Al Azaiba, Muscat", description: "A bright banquet hall with a kitchen. Good for family parties and birthdays.", pricePerHour: 95, maxGuests: 350, lat: 23.615, lng: 58.3, facilities: ["Parking", "Catering"], decoration: true },
        { name: "Muttrah Business Hub", area: "Muttrah", address: "Muttrah, Muscat", description: "A business hall close to the corniche for workshops and small conferences.", pricePerHour: 40, maxGuests: 120, lat: 23.6169, lng: 58.5667, facilities: ["Wi-Fi", "Air conditioning"], decoration: false }
    ]);

    // ---------- bookings ----------
    // u = user number, v = venue number, days = days from today
    const list = [
        { u: 0, v: 0, days: -40, eventType: "Wedding", startHour: 16, endHour: 22, guests: 350 },
        { u: 1, v: 0, days: -25, eventType: "Birthday", startHour: 17, endHour: 21, guests: 120 },
        { u: 2, v: 1, days: -30, eventType: "Meeting", startHour: 9, endHour: 13, guests: 80 },
        { u: 3, v: 1, days: -15, eventType: "Conference", startHour: 9, endHour: 15, guests: 200 },
        { u: 0, v: 2, days: -20, eventType: "Meeting", startHour: 10, endHour: 12, guests: 25 },
        { u: 2, v: 3, days: -10, eventType: "Competition", startHour: 8, endHour: 18, guests: 600 },
        { u: 0, v: 4, days: 10, eventType: "Birthday", startHour: 17, endHour: 21, guests: 100 },
        { u: 1, v: 1, days: 20, eventType: "Conference", startHour: 9, endHour: 15, guests: 200 },
        { u: 3, v: 5, days: 14, eventType: "Meeting", startHour: 13, endHour: 16, guests: 60 },
        { u: 1, v: 2, days: 5, eventType: "Meeting", startHour: 10, endHour: 12, guests: 20, cancelled: true }
    ];
    const bookings = await bookingModel.insertMany(
        list.map((b) => ({
            userId: String(users[b.u]._id),
            venueId: String(venues[b.v]._id),
            eventType: b.eventType,
            date: day(b.days),
            startHour: b.startHour,
            endHour: b.endHour,
            guests: b.guests,
            total: (b.endHour - b.startHour) * venues[b.v].pricePerHour,
            cancelled: b.cancelled === true
        }))
    );

    // ---------- reviews (one for each of the first 6 bookings, which are completed) ----------
    const texts = [
        { stars: 5, recommend: true, text: "Beautiful hall and very professional staff. Our wedding went perfectly." },
        { stars: 4, recommend: true, text: "Good value for the price. Parking was easy for all our guests." },
        { stars: 5, recommend: true, text: "Great place for our company meeting. The internet was fast." },
        { stars: 4, recommend: true, text: "Clean and comfortable." },
        { stars: 4, recommend: true, text: "Quiet room, good for interviews." },
        { stars: 3, recommend: false, text: "Huge hall, but too big for a small event." }
    ];
    await reviewModel.insertMany(
        texts.map((r, i) => ({
            ...r,
            bookingId: String(bookings[i]._id),
            venueId: bookings[i].venueId,
            userId: bookings[i].userId,
            name: users[list[i].u].name
        }))
    );

    console.log("Sample data added: 5 users, 6 venues, 10 bookings, 6 reviews.");
} catch (err) {
    console.log(err);
}
await mongoose.disconnect();
