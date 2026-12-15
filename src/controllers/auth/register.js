import { Router } from "express";
import { send, setErrResMsg } from "../../helper/responseHelper.js";
import initcustomerModel from "../../model/customer.js";
import { RESPONSE } from "../../config/global.js";
import {
  emailRegex,
  passwordRegex,
  phoneRegex,
} from "../../config/constants.js";
import bcrypt from "bcrypt";
let router = Router();

export default router.post("/", async (req, res) => {
  try {
    let { name, phone, email, address, password } = req.body;
    let customerModel = await initcustomerModel();
    if (!name) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "name"));
    }
    if (!email) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "email"));
    }
    email = String(email).trim().toLowerCase();
    if (!email.match(emailRegex)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "email"));
    }
    if (!phone) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "phone"));
    }
    phone = String(phone).trim();
    if (!phone.match(phoneRegex)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "phone"));
    }
    if (!address) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "address"));
    }
    if (!password) {
      return send(res, setErrResMsg(RESPONSE.REQUIRED, "password"));
    }
    if (!String(password).match(passwordRegex)) {
      return send(res, setErrResMsg(RESPONSE.INVALID, "password"));
    }

    let emailExists = await customerModel.findOne({
      where: { email: email },
    });
    if (emailExists) {
      return send(res, setErrResMsg(RESPONSE.ALREADY_EXISTS, "email"));
    }
    let phoneExists = await customerModel.findOne({
      where: { phone: phone },
    });
    if (phoneExists) {
      return send(res, setErrResMsg(RESPONSE.ALREADY_EXISTS, "phone"));
    }

    let encryptedPassword = await bcrypt.hash(String(password), 10);

    await customerModel.create({
      name: String(name).trim(),
      email: email,
      phone: phone,
      address: address,
      password: encryptedPassword,
    });
    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    // two requests with the same email/phone at the same time
    if (error.name === "SequelizeUniqueConstraintError") {
      return send(res, setErrResMsg(RESPONSE.ALREADY_EXISTS, "email or phone"));
    }
    console.log("User Register:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});
