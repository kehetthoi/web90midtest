import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  content: { type: String, required: true },
  create: { type: Date, required: true, default: Date.now },
  update: { type: Date, required: true, default: Date.now },
});
const Post = mongoose.model("Post", postSchema);
export default Post;
