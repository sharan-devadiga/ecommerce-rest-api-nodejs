import { DataTypes } from "sequelize";
import { getConnection } from "../helper/database.js";

let customer = null;

let initcustomerModel = async () => {
  if (customer) return customer;
  let sequelize = await getConnection();
  customer = sequelize.define(
    "customermodel",
    {
      customer_id: {
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      //1 Admin And 2 Customer
      role: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 2,
      },
      //1 ACTIVE And 2 INACTIVE
      isActive: {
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
  await customer.sync();
  return customer;
};
export default initcustomerModel;
