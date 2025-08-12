// src/controllers/order.controller.js
export const listOrders = async (req, res, next) => {
  try {
    res.json([]); // stub: luego lo conectamos a la DB
  } catch (err) {
    next(err);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    // stub: validaciones + cálculo total + guardado
    res.status(201).json({ ok: true, orderId: "stub-order-id" });
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    res.json({ id, status: "pending" }); // stub
  } catch (err) {
    next(err);
  }
};

// Más adelante conectamos esto con Mercado Pago / Stripe
export const checkout = async (req, res, next) => {
  try {
    res.json({ ok: true, redirectUrl: "https://example.com/checkout" }); // stub
  } catch (err) {
    next(err);
  }
};
