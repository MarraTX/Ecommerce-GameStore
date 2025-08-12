import { Router } from "express";
import { listGames, createGame } from "../controllers/game.controller.js";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.get("/", listGames);
router.post("/", requireAuth, createGame); // luego podemos requerir rol admin

export default router;
