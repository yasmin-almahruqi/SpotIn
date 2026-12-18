import mongoose from "mongoose";

// Text: eventType | Number: startHour, endHour, guests, total
// Boolean: cancelled | Date: date (the event day), createdAt, updatedAt
const bookingSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true },
        venueId: { type: String, required: true },
        eventType: { type: String, required: true },
        date: { type: Date, required: true },
        startHour: { type: Number, required: true },
        endHour: { type: Number, required: true },
        guests: { type: Number, required: true },
        total: { type: Number, required: true }, // worked out by the server
        cancelled: { type: Boolean, default: false }
    },
    { timestamps: true }
);

const bookingModel = mongoose.model("bookings", bookingSchema, "bookings");

export default bookingModel;
