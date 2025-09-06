import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Content is required" });
  const post = new Post({
    userId: req.user._id,
    content,
    create: new Date(),
    update: new Date(),
  });
  await post.save();
  res.json({ message: "Post created", post });
};
export const updatePost = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Content is required" });
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  if (post.userId !== req.user._id.toString()) {
    return res.status(403).json({ error: "Not authorized" });
  }
  post.content = content;
  post.update = new Date();
  await post.save();
  res.json({ message: "Post updated", post });
};
export default { createPost, updatePost };