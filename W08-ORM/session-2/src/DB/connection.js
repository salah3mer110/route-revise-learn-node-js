import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("blogs_app_seq", "root", "root", {
  host: "127.0.0.1",
  dialect: "mysql",
});

export async function connectDB() {
  await sequelize
    .authenticate()
    .then(() => console.log("DB connected successfully!"))
    .catch((error) => console.log("Failed to connect DB: " + error.message));
}

export async function syncTables() {
  await sequelize
    .sync()
    .then(() => console.log("Tables synced successfully!"))
    .catch((error) => console.log("Failed to sync tables: " + error.message));
}
