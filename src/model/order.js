import { DataTypes } from "sequelize";
import { getConnection } from "../helper/database.js";
import initcustomerModel from "./customer.js";

let order = null;

let initorderModel = async () => {
  if (order) return order;
  let sequelize = await getConnection();

  let Customer = await initcustomerModel();
  order = sequelize.define(
    "order",
    {
      order_id: {
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      customer_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      //pending=1
      order_status: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
    },
    {
      freezeTableName: true,
      timestamps: true,
    },
  );
  Customer.hasMany(order, {
    foreignKey: "customer_id",
  });
  order.belongsTo(Customer, {
    foreignKey: "customer_id",
  });

  await order.sync();
  return order;
};
export default initorderModel;
