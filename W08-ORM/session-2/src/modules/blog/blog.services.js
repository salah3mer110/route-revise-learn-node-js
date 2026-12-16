import { Blog } from "../../DB/models/blog.model.js";
import { User } from "../../DB/models/user.model.js";

export const createBlog = async (req, res) => {
  // {title, content, userId}
  try {
    const { userId } = req.body;

    // check userId existence
    const user = await User.findByPk(userId);
    if (!user)
      res.status(404).json({ success: false, message: "User not found!" });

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

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    // check user existence
    const user = await User.findByPk(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });

    // check existence
    const blog = await Blog.findByPk(id);

    if (blog.userId !== Number(userId))
      return res.status(403).json({
        success: false,
        message: `Blog does not belong to this user!`,
      });

    // update
    const results = await blog.update({ ...req.body });

    // check if updated
    if (!results[0])
      return res
        .status(502)
        .json({ success: false, message: "Can't update blog!" });

    return res
      .status(200)
      .json({ success: true, message: "Blog updated successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    // check user existence
    const user = await User.findByPk(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });

    // check existence
    const blog = await Blog.findByPk(id);

    if (blog.userId !== Number(userId))
      return res.status(403).json({
        success: false,
        message: `Blog does not belong to this user!`,
      });

    // soft delete
    await blog.destroy({ where: { id } });
    return res
      .status(200)
      .json({ success: true, message: "Blog deleted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};

export const allBlogs = async (req, res) => {
  try {
    const blogs = await Blog.findAll({ include: User });
    return res.status(200).json({ success: true, data: blogs });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
