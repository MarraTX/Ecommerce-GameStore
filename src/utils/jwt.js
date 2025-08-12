import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signAccessToken(payload, opts = {}) {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
    ...opts,
  });
}

export function signRefreshToken(payload, opts = {}) {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.REFRESH_JWT_EXPIRES_IN,
    ...opts,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}
