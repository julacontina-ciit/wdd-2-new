import mongoose from "mongoose";
import bcrypt from "bcrypt";

GameSchema = new mongoose.Schema(
    {
        genre: { type: String, required: true },
        title: { type: String, required: true },
        platforms: { type: String, required: true },
        releaseYear: { type: int, required: true },
        slug: { type: String, required: true },
        summary: { type: Text, required: true },
        rating: { type: Number, required: true },
        developer: { type: String, required: true },
        publisher: { type: String, required: true },
        cover_url: { type: String, required: true },
    },
    { timestamps: true },
);
