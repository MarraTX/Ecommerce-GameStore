import mongoose from "mongoose";
import { env } from "../config/env.js";

export async function connectMongo() {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log("✅ MongoDB conectado");
  } catch (err) {
    console.error("❌ Error conectando MongoDB:", err.message);
    process.exit(1);
  }
}
