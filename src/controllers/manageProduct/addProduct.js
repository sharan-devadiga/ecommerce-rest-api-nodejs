import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import initproductModel from "../../model/productModel.js";
import { authenticate } from "../../middlewares/authenticate.js";
import { ROLE } from "../../config/constants.js";
import { isValidPrice } from "../../helper/validators.js";

let router = Router();

export default router.post("/", authenticate, async (req, res) => {
  try {
    if (req.user.role !== ROLE.ADMIN) {
      return send(res, RESPONSE.ACCESS_DENIED);
    }
    let { product_name, price, description } = req.body;

    if (!product_name) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "Product Name"));
    }
    if (price === undefined || price === "") {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "price"));
    }
    if (!isValidPrice(price)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "price"));
    }

    let productModel = await initproductModel();
    await productModel.create({
      product_name: String(product_name).trim(),
      price: price,
      description: description,
    });
    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("Create Product", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
