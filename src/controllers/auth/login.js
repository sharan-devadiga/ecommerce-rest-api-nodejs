import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import initcustomerModel from "../../model/customer.js";
import { RESPONSE } from "../../config/global.js";
import { STATUS } from "../../config/constants.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
let router = Router();

export default router.post("/", async (req, res) => {
  try {
    let { email, password } = req.body;
    let customerModel = await initcustomerModel();

    if (!email) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "email"));
    }
    if (!password) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "password"));
    }

    let customerData = await customerModel.findOne({
      where: { email: String(email).trim().toLowerCase() },
    });

    // same message for a wrong email and a wrong password,
    // so nobody can find out which emails are registered
    let isValid =
      customerData &&
      customerData.isActive === STATUS.ACTIVE &&
      (await bcrypt.compare(String(password), customerData.password));

    if (!isValid) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "Email or password"));
    }

    let token = jwt.sign(
      {
        user_id: customerData.customer_id,
        name: customerData.name,
        role: customerData.role,
      },
      process.env.SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" },
    );
    return send(res, RESPONSE.SUCCESS, token);
  } catch (error) {
    console.log("User Login:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
