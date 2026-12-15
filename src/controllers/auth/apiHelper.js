import { Router } from "express";
import register from "./register.js";
import login from "./login.js";
import myProfile from "./myProfile.js";

let router = Router();
router.use("/register", register);
router.use("/login", login);
router.use("/my", myProfile);

export default router;
