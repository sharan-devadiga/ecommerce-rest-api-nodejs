import { Router } from "express";
import initorderModel from "../../model/order.js";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import { authenticate } from "../../middlewares/authenticate.js";
import initproductModel from "../../model/productModel.js";
import { STATUS } from "../../config/constants.js";
import initorderitemmodel from "../../model/order_item.js";
import { getConnection } from "../../helper/database.js";
import { isUuid } from "../../helper/validators.js";

let router = Router();

export default router.post("/", authenticate, async (req, res) => {
  try {
    let productModel = await initproductModel();
    let orderitemModel = await initorderitemmodel();
    let orderModel = await initorderModel();
    if (!req.user.user_id) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "User"));
    }

    let { products } = req.body;
    if (!Array.isArray(products) || products.length === 0) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "products"));
    }

    // validate every item, and add up the quantity if a product is repeated
    let quantities = new Map();
    for (let item of products) {
      if (!item || !isUuid(item.product_id)) {
        return send(res, setErrResMsg(RESPONSE.INVALID, "product_id"));
      }
      let quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        return send(res, setErrResMsg(RESPONSE.INVALID, "quantity"));
      }
      quantities.set(
        item.product_id,
        (quantities.get(item.product_id) || 0) + quantity,
      );
    }

    // one query for all products, price always comes from the database
    let productData = await productModel.findAll({
      where: { product_id: [...quantities.keys()], isactive: STATUS.ACTIVE },
    });
    if (productData.length !== quantities.size) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Product"));
    }

    let totalAmount = 0;
    let order_items = productData.map((product) => {
      let quantity = quantities.get(product.product_id);
      let subtotal = Math.round(Number(product.price) * quantity * 100) / 100;
      totalAmount += subtotal;
      return {
        product_id: product.product_id,
        quantity: quantity,
        price: product.price,
        subtotal: subtotal,
      };
    });
    totalAmount = Math.round(totalAmount * 100) / 100;

    // order and its items are saved together, or not at all
    let sequelize = await getConnection();
    let orderData = await sequelize.transaction(async (transaction) => {
      let order = await orderModel.create(
        { customer_id: req.user.user_id, total_amount: totalAmount },
        { transaction },
      );
      await orderitemModel.bulkCreate(
        order_items.map((item) => ({ ...item, order_id: order.order_id })),
        { transaction },
      );
      return order;
    });

    return send(res, RESPONSE.SUCCESS, {
      order_id: orderData.order_id,
      total_amount: totalAmount,
    });
  } catch (error) {
    console.log("Create order:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
