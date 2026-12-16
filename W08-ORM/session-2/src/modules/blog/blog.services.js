import { Blog } from "../../DB/models/blog.model.js";
import { User } from "../../DB/models/user.model.js";

export const createBlog = async (req, res) => {
  // {title, content, userId}
  try {
    const { userId } = req.body;
    // check userId existence
    const user = await User.findByPk(userId);
    if (!user)
      res.status(404).json({ success: false, message: "user not found!" });
    const blog = await Blog.create(req.body, {
      fields: ["title", "content", "userId"],
    });
    return res.status(201).json({
      success: true,
      message: "Blog created successfully!",
      data: blog,
    });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
