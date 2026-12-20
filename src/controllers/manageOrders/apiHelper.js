import { Router } from "express";
import createOrder from "./createOrder.js";
import myOrders from "./myOrders.js";
import updateOrderStatus from "./updateOrderStatus.js";

let router = Router();
router.use("/create", createOrder);
router.use("/my-orders", myOrders);
router.use("/update-status", updateOrderStatus);

export default router;
