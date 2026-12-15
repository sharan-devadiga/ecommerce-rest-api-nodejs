import { Router } from "express";
import initorderModel from "../../model/order.js";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import { authenticate } from "../../middlewares/authenticate.js";
import initproductModel from "../../model/productModel.js";
import initorderitemmodel from "../../model/order_item.js";
import { isUuid } from "../../helper/validators.js";
let router = Router();

export default router.get("/", authenticate, async (req, res) => {
  try {
    let orderModel = await initorderModel();
    let orderitemModel = await initorderitemmodel();
    let productModel = await initproductModel();
    let { order_id } = req.query;
    let where = {};
    if (order_id) {
      if (!isUuid(order_id)) {
        return send(res, setErrResMsg(RESPONSE.INVALID, "order_id"));
      }
      where.order_id = order_id;
    }
    where.customer_id = req.user.user_id;

    let orderData = await orderModel.findAll({
      where,
      include: [{ model: orderitemModel, include: productModel }],
      order: [["createdAt", "DESC"]],
    });
    if (orderData.length === 0) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Orders"));
    }

    return send(res, RESPONSE.SUCCESS, orderData);
  } catch (error) {
    console.log("My Orders:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
