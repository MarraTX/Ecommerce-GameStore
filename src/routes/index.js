import { Router } from "express";
import gameRouter from "./game.routes.js";
import orderRouter from "./order.routes.js";
import authRouter from "./auth.routes.js";

const router = Router();

router.use("/games", gameRouter);
router.use("/orders", orderRouter);
router.use("/auth", authRouter);

export default router;
