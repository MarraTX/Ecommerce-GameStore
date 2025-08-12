import bcrypt from "bcrypt";
import { z } from "zod";
import { User } from "../models/User.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyToken,
} from "../utils/jwt.js";

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(72),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(72),
});

function buildAuthResponse(user) {
  const payload = {
    sub: String(user._id),
    email: user.email,
    role: user.role ?? "user",
  };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  return {
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role ?? "user",
    },
    accessToken,
    refreshToken,
  };
}

export const register = async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);

    const exists = await User.findOne({ email: data.email });
    if (exists)
      return res.status(409).json({ message: "El email ya está registrado" });

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await User.create({
      name: data.name,
      email: data.email,
      passwordHash,
    });

    return res.status(201).json(buildAuthResponse(user));
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res
        .status(400)
        .json({ message: "Datos inválidos", issues: err.issues });
    }
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email });
    if (!user)
      return res.status(401).json({ message: "Credenciales inválidas" });

    const ok = await bcrypt.compare(data.password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

    return res.json(buildAuthResponse(user));
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res
        .status(400)
        .json({ message: "Datos inválidos", issues: err.issues });
    }
    next(err);
  }
};

export const me = async (req, res, _next) => {
  // req.user viene del middleware requireAuth
  return res.json({ user: req.user });
};

export const refresh = async (req, res, _next) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken)
      return res.status(400).json({ message: "refreshToken requerido" });

    const payload = verifyToken(refreshToken); // mismo secret; en prod conviene rotación/blacklist
    const accessToken = signAccessToken({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    });

    return res.json({ accessToken });
  } catch (_err) {
    return res
      .status(401)
      .json({ message: "refreshToken inválido o expirado" });
  }
};

export const logout = async (_req, res, _next) => {
  // Si usaras cookies/blacklist, aquí invalidás. Con JWT stateless, el logout es del lado cliente.
  return res.json({ ok: true });
};
