import { Router } from "express";
import initorderModel from "../../model/order.js";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import { ORDER_STATUS } from "../../config/constants.js";
import { authenticate } from "../../middlewares/authenticate.js";

let router = Router();

export default router.put("/", authenticate, async (req, res) => {
  try {
    let orderModel = await initorderModel();
    let { order_id } = req.query;
    let where = { customer_id: req.user.user_id };
    if (!order_id) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "order_id"));
    }
    where.order_id = order_id;

    let orders = await orderModel.findOne({ where });
    if (!orders) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Orders"));
    }
    if (
      orders.order_status === ORDER_STATUS.SHIPPED ||
      orders.order_status === ORDER_STATUS.DELIVERED ||
      orders.order_status === ORDER_STATUS.CANCELLED
    ) {
      return send(
        res,
        setErrResMsg(RESPONSE.OTHER, "You cant Cancel Your Order"),
      );
    }
    await orderModel.update(
      { order_status: ORDER_STATUS.CANCELLED },
      { where },
    );
    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("CancelOrder:", error);

    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
