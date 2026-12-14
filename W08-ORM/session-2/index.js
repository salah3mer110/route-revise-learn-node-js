import express from "express";
import bootstrap from "./src/app.controller.js";
const app = express();
const port = 3001;

await bootstrap(app, express);

app.listen(port, () => {
  console.log(`Blog app is running on port: ${port}`);
});
