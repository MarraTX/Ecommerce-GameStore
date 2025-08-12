import dotenv from "dotenv";
dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 4000),
  MONGO_URI:
    process.env.MONGO_URI ?? "mongodb://localhost:27017/videogames_store",
  JWT_SECRET: process.env.JWT_SECRET ?? "change_me",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? "1h",
  REFRESH_JWT_EXPIRES_IN: process.env.REFRESH_JWT_EXPIRES_IN ?? "7d",
};
