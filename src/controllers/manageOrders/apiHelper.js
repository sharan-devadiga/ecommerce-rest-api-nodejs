import { Router } from "express";
import createOrder from "./createOrder.js";
import myOrders from "./myOrders.js";

let router = Router();
router.use("/create", createOrder);
router.use("/my-orders", myOrders);

export default router;
