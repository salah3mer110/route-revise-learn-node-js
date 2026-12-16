import { User } from "../../DB/models/user.model.js";

export const register = async (req, res) => {
  try {
    // creation in DB
    const user = await User.create(req.body, {
      fields: ["userName", "email", "password", "gender", "birthDate", "age"], // fields => only fields I want in creation
    });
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
    const { email, password } = req.body;
    const user = await User.findOne({
      where: { email },
      attributes: ["userName", "password", "email"], //attributes => only fields I want to select
    });
    if (!user)
      res.status(404).json({ success: false, message: "invlaid email!" });

    if (user.password !== password)
      res.status(400).json({ success: false, message: "invlaid password!" });

    res.status(200).json({ success: true, message: "successfully logged in!" });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
