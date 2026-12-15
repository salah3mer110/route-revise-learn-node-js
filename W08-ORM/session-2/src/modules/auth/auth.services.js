import { User } from "../../DB/models/user.model.js";

export const register = async (req, res) => {
  try {
    // creation in DB
    const user = await User.create(req.body);
    return res
      .status(201)
      .json({ success: true, message: "user created successfully!", user });
  } catch (error) {
    if (error.name)
      return res.status(400).json({
        success: false,
        message: error.errors.map((err) => err.message),
      });
    return res.status(505).json({ success: false, error });
  }
};
export const login = async (req, res) => {
  try {
    // finders methods
    // 1- findAll => returns all matched users
    // const users = await User.findAll();

    // 2- findByPk => returns matched Pk
    // const user = await User.findByPk(7);

    // 3- findOne => find first one matches
    // const user = await User.findOne({ where: { userName: "salah123" } });

    // 4- findOrCreate  => find if matched, else it creates the default
    // const [user, created] = await User.findOrCreate({
    //   where: { userName: "test" },
    //   defaults: {
    //     email: "test@gmail.com",
    //     password: "12345",
    //     userName: "test",
    //   },
    // });

    // 5- findAndCountAll
    const { count, rows } = await User.findAndCountAll({
      where: { userName: "aya123" },
      offset: 1,
      limit: 1,
    });
    res.status(200).json({ success: true, count, rows });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
