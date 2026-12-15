import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
import initcustomerModel from "../../model/customer.js";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";

let router = Router();

export default router.get("/", authenticate, async (req, res) => {
  try {
    let customerModel = await initcustomerModel();

    let customerData = await customerModel.findByPk(req.user.user_id, {
      attributes: { exclude: ["password"] },
    });
    if (!customerData) {
      return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Customer"));
    }
    return send(res, RESPONSE.SUCCESS, customerData);
  } catch (error) {
    console.log("My Profile:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
