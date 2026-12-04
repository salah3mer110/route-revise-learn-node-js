const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

const userRouter = express.Router();

let users = [];
// search
userRouter.get("/search", (req, res) => {
  const { name } = req.query;
  const filteredUsers = users.filter((user) => user.name === name);
  return res.status(200).json({ results: filteredUsers });
});
// get all users
userRouter.get("/", (req, res) => {
  return res.status(200).json({ results: users });
});

// get single user
userRouter.get("/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((user) => user.id === id);
  if (!user) return res.status(404).json({ message: "user no found!" });

  return res.status(200).json({ results: user });
});

// create user
userRouter.post("/", (req, res) => {
  const { id, email, password, name } = req.body;
  const userExists = users.find((user) => user.id === id);
  if (userExists)
    return res.status(404).json({ message: "user already exists!" });
  users.push({ id, email, password, name });
  return res.status(201).json({ message: `user created successfuly!` });
});

// update user
userRouter.patch("/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((user) => user.id === id);
  if (!user) return res.status(404).json({ message: "user no found!" });
  users = users.map((user) => {
    if (user.id === id) return { ...user, ...req.body };
    return user;
  });
  return res.status(200).json({ message: `user updated successfuly!` });
});

// delete user
userRouter.delete("/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((user) => user.id === id);
  if (!user) return res.status(404).json({ message: "user no found!" });
  users = users.filter((user) => user.id !== id);
  return res.status(200).json({ message: `user deleted successfuly!` });
});

app.use("/users", userRouter);

app.all("/*splat", (req, res) => {
  return res.status(404).json({ message: "Not Found!" });
});

app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});
