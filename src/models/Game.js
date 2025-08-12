import mongoose from "mongoose";

const GameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    platform: {
      type: String,
      enum: ["PlayStation", "PC", "Xbox"],
      required: true,
    },
    genre: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    description: { type: String },
    image: { type: String },
    releaseDate: { type: Date },
  },
  { timestamps: true }
);

export const Game = mongoose.model("Game", GameSchema);
