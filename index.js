import express from "express";
import dotenv from "dotenv";
import { getConnection } from "./src/helper/database.js";
import initorderitemmodel from "./src/model/order_item.js";
import { send, setErrResMsg } from "./src/helper/responseHelper.js";
import { RESPONSE } from "./src/config/global.js";
import routes from "./routes.js";
dotenv.config();
let app = express();
let PORT = process.env.PORT || 7000;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
routes(app);

// unknown route
app.use((req, res) => {
  return send(res, setErrResMsg(RESPONSE.NOT_FOUND, "Route"));
});

// bad JSON body and any other error that was not caught
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return send(res, setErrResMsg(RESPONSE.INVALID, "Request body"));
  }
  console.log("Server Error:", error);
  return send(res, RESPONSE.UNKNOWN_ERROR);
});

let start = async () => {
  try {
    await getConnection();
    // order items depend on orders, products and customers,
    // so this creates all the tables
    await initorderitemmodel();
    app.listen(PORT, () => {
      console.log("Server Listening On ", PORT);
    });
  } catch (error) {
    console.log("Server could not start:", error.message);
    process.exit(1);
  }
};

start();
