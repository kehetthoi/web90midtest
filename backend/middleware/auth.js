import User from "../models/User.js";

const auth = async (req, res, next) => {
  const apiKey = req.query.apiKey;
  if (!apiKey) return res.status(401).json({ error: "API key required" });
  const user = await User.findOne({ apiKey });
  if (!user) return res.status(401).json({ error: "Invalid API key" });
  req.user = user;
  next();
};
export default auth;
