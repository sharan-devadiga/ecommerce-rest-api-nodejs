import { DataTypes } from "sequelize";
import { getConnection } from "../helper/database.js";

let product = null;

let initproductModel = async () => {
  if (product) return product;

  let sequelize = await getConnection();
  product = sequelize.define(
    "product",
    {
      product_id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      product_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      isactive: {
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
  await product.sync();
  return product;
};
export default initproductModel;
