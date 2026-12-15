import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import initproductModel from "../../model/productModel.js";
import { authenticate } from "../../middlewares/authenticate.js";
import { ROLE, STATUS } from "../../config/constants.js";
import { isUuid } from "../../helper/validators.js";

let router = Router();

// Soft delete: the product is marked inactive, the row stays in the database
export default router.put("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== ROLE.ADMIN) {
      return send(res, RESPONSE.ACCESS_DENIED);
    }
    let productModel = await initproductModel();

    let { product_id } = req.query;

    if (!product_id) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "product_id"));
    }
    if (!isUuid(product_id)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "product_id"));
    }

    let where = { product_id: product_id, isactive: STATUS.ACTIVE };
    let isContain = await productModel.findOne({ where });
    if (!isContain) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Product"));
    }

    let updates = { isactive: STATUS.INACTIVE };
    await productModel.update(updates, { where });
    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("Delete Product", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
