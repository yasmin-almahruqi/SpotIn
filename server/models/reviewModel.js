import mongoose from "mongoose";

// Text: name, text | Number: stars | Boolean: recommend | Date: createdAt, updatedAt
const reviewSchema = new mongoose.Schema(
    {
        venueId: { type: String, required: true },
        userId: { type: String, required: true },
        bookingId: { type: String, required: true },
        name: { type: String, required: true },
        stars: { type: Number, required: true },
        text: { type: String, required: true },
        recommend: { type: Boolean, default: true }
    },
    { timestamps: true }
);

const reviewModel = mongoose.model("reviews", reviewSchema, "reviews");

export default reviewModel;
