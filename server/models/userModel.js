import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        password: { type: String, required: true }, // bcrypt hash, never the real password
        role: { type: String, default: "customer" } // "customer" or "admin"
    },
    { timestamps: true }
);

const userModel = mongoose.model("users", userSchema, "users");

export default userModel;
