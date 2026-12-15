import { Router } from "express";
import addProduct from "./addProduct.js";
import listproduct from "./listproduct.js";
import updateProduct from "./updateProduct.js";
import deleteProduct from "./deleteProduct.js";

let router = Router();
router.use("/add", addProduct);
router.use("/list", listproduct);
router.use("/edit", updateProduct);
router.use("/delete", deleteProduct);

export default router;
