import authApiHelper from "./src/controllers/auth/apiHelper.js";
import productsApiHelper from "./src/controllers/manageProduct/apiHelper.js";
import ordersApiHelper from "./src/controllers/manageOrders/apiHelper.js";

const routes = (app) => {
  app.use("/auth", authApiHelper);
  app.use("/products", productsApiHelper);
  app.use("/orders", ordersApiHelper);
};
export default routes;
