import { User } from "../../DB/models/user.model.js";

export const register = async (req, res) => {
  //   const { email, password, username, birth_date, gender } = req.body; // {email, password, username, birth_date, gender}

  console.log({ data: req.body });
  // creation in DB
  // 1- build + save
  // const user = User.build(req.body);
  // await user.save();

  // 2- instance + save
  // const user = new User(req.body);
  // await user.save();

  // 3- create
  const user = await User.create(req.body);

  return res.status(201).json({ success: true, user, created });
};
export const login = (req, res) => {};
