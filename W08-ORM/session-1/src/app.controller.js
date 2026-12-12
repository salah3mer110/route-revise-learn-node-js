import { connectDB, syncTables } from "./DB/connection.js";
import { Person } from "./DB/models/user.model.js";

const bootstrap = async (app, express) => {
  app.use(express.json());

  // connect DB
  await connectDB();
  // sync tables
  await syncTables();

  try {
    const user = await Person.create({
      first_name: "salah",
      last_name: "amer",
      age: 23,
      email: "salahhh@gmail.com",
    });
    console.log(user.fullname);
  } catch (error) {
    console.log(error.message);
  }

  app.all("/*splat", (req, res) =>
    res.status(404).json({ success: false, message: "Page not found!" }),
  );
};

export default bootstrap;
