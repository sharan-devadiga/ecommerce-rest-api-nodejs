import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import initproductModel from "../../model/productModel.js";
import { STATUS } from "../../config/constants.js";
import { isUuid } from "../../helper/validators.js";

let router = Router();

export default router.get("/", async (req, res) => {
  try {
    let productModel = await initproductModel();
    let { product_id } = req.query;
    let where = { isactive: STATUS.ACTIVE };
    if (product_id) {
      if (!isUuid(product_id)) {
        return send(res, setErrResMsg(RESPONSE.INVALID, "product_id"));
      }
      where.product_id = product_id;
    }

    let productData = await productModel.findAll({ where });
    return send(res, RESPONSE.SUCCESS, productData);
  } catch (error) {
    console.log("List Products:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
