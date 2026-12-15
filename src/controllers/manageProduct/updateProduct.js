import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import initproductModel from "../../model/productModel.js";
import { authenticate } from "../../middlewares/authenticate.js";
import { ROLE } from "../../config/constants.js";
import { isUuid, isValidPrice } from "../../helper/validators.js";

let router = Router();

export default router.put("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== ROLE.ADMIN) {
      return send(res, RESPONSE.ACCESS_DENIED);
    }
    let productModel = await initproductModel();
    let { product_id } = req.query;
    let { product_name, price, description } = req.body;

    if (!product_id) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "product_id"));
    }
    if (!isUuid(product_id)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "product_id"));
    }

    let where = { product_id: product_id };
    let isContain = await productModel.findOne({ where });
    if (!isContain) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Product"));
    }

    let updates = {};
    if (product_name && product_name !== "") {
      updates.product_name = String(product_name).trim();
    }
    if (price !== undefined && price !== "") {
      if (!isValidPrice(price)) {
        return send(res, setErrResMsg(RESPONSE.INVALID, "price"));
      }
      updates.price = price;
    }
    if (description && description !== "") {
      updates.description = description;
    }
    if (Object.keys(updates).length === 0) {
      return send(
        res,
        setErrResMsg(RESPONSE.REQUIRED, "product_name, price or description"),
      );
    }

    await productModel.update(updates, { where });
    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("Update Product:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
