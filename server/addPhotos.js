// Adds a photo to each sample venue:  npm run photos
// It only changes the image field of the six venues. Nothing is deleted.
import mongoose from "mongoose";
import "dotenv/config";
import venueModel from "./models/venueModel.js";

// The photo files are saved in client/public/venues
const photos = {
    "Al Bustan Grand Hall": "/venues/al-bustan.jpg",
    "Seeb Conference Center": "/venues/seeb.jpg",
    "Qurum Meeting Suite": "/venues/qurum.jpg",
    "Mawaleh Event Arena": "/venues/mawaleh.jpg",
    "Azaiba Banquet Hall": "/venues/azaiba.jpg",
    "Muttrah Business Hub": "/venues/muttrah.jpg"
};

try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connected!");

    for (const name in photos) {
        const result = await venueModel.updateOne({ name: name }, { image: photos[name] });
        console.log(name + ": " + (result.matchedCount > 0 ? "photo added" : "venue not found"));
    }
} catch (err) {
    console.log(err);
}
await mongoose.disconnect();