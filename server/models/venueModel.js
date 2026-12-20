import mongoose from "mongoose";

// Text: name, area, address, description | Number: pricePerHour, maxGuests, lat, lng
// Boolean: available | Date: createdAt, updatedAt (added by timestamps)
const venueSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        area: { type: String, required: true },
        address: { type: String, required: true },
        description: { type: String, default: "" },
        pricePerHour: { type: Number, required: true },
        maxGuests: { type: Number, required: true },
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
        facilities: { type: [String], default: [] },
        available: { type: Boolean, default: true },
        image: { type: String, default: "" }
    },
    { timestamps: true }
);

const venueModel = mongoose.model("venues", venueSchema, "venues");

export default venueModel;
