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
  // const user = await User.create(req.body);

  // 4- bulkCreate => more than 1 user
  // const users = await User.bulkCreate([
  //   {
  //     email: "ss.tEst1@example.com",
  //     userName: "ss123",
  //     password: "12345678s",
  //     birthDate: "2003-10-01",
  //     gender: "female",
  //   },
  //   {
  //     email: "fff.tEst1@example.com",
  //     userName: "fff123",
  //     password: "12345678s",
  //     birthDate: "2003-10-01",
  //     gender: "female",
  //   },
  // ]);

  // 5- upsert  => update or create  returns [user, created ], if created = true -> create, else -> updated
  const [user, created] = await User.upsert(req.body);
  return res.status(201).json({ success: true, user, created });
};
export const login = (req, res) => {};
