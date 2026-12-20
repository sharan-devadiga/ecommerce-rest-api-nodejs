import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import { isUuid } from "../../helper/validators.js";
import { ORDER_STATUS, ROLE, STATUS } from "../../config/constants.js";
import initorderModel from "../../model/order.js";
import { authenticate } from "../../middlewares/authenticate.js";
let router = Router();

export default router.put("/", authenticate, async (req, res) => {
  try {
    if (req.user.role != ROLE.ADMIN) {
      return send(res, RESPONSE.ACCESS_DENIED);
    }
    let orderModel = await initorderModel();
    let { order_id } = req.query;
    let { order_status } = req.body;
    let where = {
      order_id: order_id,
    };
    let updates = {};

    if (!order_id) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "order_id"));
    }
    if (!isUuid(order_id)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "order_id"));
    }
    if (order_status && Object.values(ORDER_STATUS).includes(order_status)) {
      updates.order_status = order_status;
    } else {
      return send(res, setErrResMsg(RESPONSE.INVALID, "Data"));
    }

    await orderModel.update(updates, { where });

    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("Update Order Status", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
