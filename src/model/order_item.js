import { DataTypes } from "sequelize";
import { getConnection } from "../helper/database.js";
import initorderModel from "./order.js";
import initproductModel from "./productModel.js";

let orderitem = null;

let initorderitemmodel = async () => {
  if (orderitem) return orderitem;
  let sequelize = await getConnection();
  let order = await initorderModel();
  let product = await initproductModel();
  orderitem = sequelize.define(
    "orderitem",
    {
      orderitem_id: {
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      product_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      order_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
      timestamps: true,
    },
  );
  order.hasMany(orderitem, {
    foreignKey: "order_id",
  });
  orderitem.belongsTo(order, {
    foreignKey: "order_id",
  });

  product.hasMany(orderitem, {
    foreignKey: "product_id",
  });
  orderitem.belongsTo(product, {
    foreignKey: "product_id",
  });
  await orderitem.sync();
  return orderitem;
};
export default initorderitemmodel;
