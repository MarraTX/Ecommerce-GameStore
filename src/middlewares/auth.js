import { verifyToken } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
  try {
    const auth = req.headers.authorization || "";
    const [, token] = auth.split(" "); // "Bearer <token>"
    if (!token) return res.status(401).json({ message: "Token requerido" });

    const payload = verifyToken(token);
    // payload: { sub: userId, email, ... }
    req.user = { id: payload.sub, email: payload.email, role: payload.role };
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}
