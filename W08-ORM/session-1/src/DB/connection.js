import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("sequelize_test", "root", "", {
  host: "127.0.0.1",
  dialect: "mysql",
});

export const connectDB = async function () {
  await sequelize
    .authenticate()
    .then(() => console.log("db connected successfully"))
    .catch((error) => console.log(`can't connect DB: ${error.message}`));
};

export const syncTables = async function () {
  await sequelize
    .sync({ alter: true })
    .then(() => console.log("Tables synchronized successfully"))
    .catch((error) => console.log(`Can't sync tables: ${error.message}`));
};
