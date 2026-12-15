import jwt from "jsonwebtoken";
import { RESPONSE } from "../config/global.js";
import { send } from "../helper/responseHelper.js";

// Accepts "Authorization: <token>" or "Authorization: Bearer <token>"
export const authenticate = (req, res, next) => {
  let header = req.headers["authorization"];
  if (!header) {
    return send(res, RESPONSE.UNAUTHORIZED);
  }
  let token = header.startsWith("Bearer ") ? header.slice(7) : header;
  try {
    req.user = jwt.verify(token, process.env.SECRET_KEY);
    next();
  } catch (error) {
    return send(res, RESPONSE.UNAUTHORIZED);
  }
};
