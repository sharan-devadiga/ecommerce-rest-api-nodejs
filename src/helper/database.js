import { Sequelize } from "sequelize";

let connection = null;

export let getConnection = async () => {
  if (!connection) {
    const sequelize = new Sequelize({
      database: process.env.PGDATABASE,
      username: process.env.PGUSERNAME,
      password: process.env.PGPASSWORD,
      host: process.env.PGHOST,
      port: process.env.PGPORT,
      dialect: "postgres",
      pool: {
        max: 10,
        min: 0,
        idle: 20000,
        acquire: 20000,
      },
      logging: false,
    });
    await sequelize.authenticate();
    connection = sequelize;
    console.log("Database Connected Successfully");
  }
  return connection;
};
