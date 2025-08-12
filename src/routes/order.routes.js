// src/routes/order.routes.js
import { Router } from "express";
import {
  listOrders,
  createOrder,
  getOrderById,
  checkout,
} from "../controllers/order.controller.js";

const router = Router();

// TODO: proteger con requireAuth cuando tengamos JWT
router.get("/", listOrders);
router.post("/", createOrder);
router.get("/:id", getOrderById);
router.post("/checkout", checkout);

export default router; // <- IMPORTANTE: default export
