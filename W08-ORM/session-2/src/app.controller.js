import { connectDB, syncTables } from "./DB/connection.js";
import { User } from "./DB/models/user.model.js";
import { Blog } from "./DB/models/blog.model.js";
async function bootstrap(app, express) {
  app.use(express.json());

  // connect DB
  await connectDB();
  // sync tables
  await syncTables();

  app.all("/*splat", (req, res) => {
    res.status(404).json({ success: false, message: "Page not found!" });
  });
}

export default bootstrap;
