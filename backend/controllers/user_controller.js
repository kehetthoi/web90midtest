import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

export async function register(req, res) {
  try {
    console.log("Register body:", req.body); // Log dữ liệu nhận được

    const { userName, email, password } = req.body;
    if (!userName || !email || !password)
      return res.status(400).json({ error: "Missing fields" });

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ error: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = new User({ userName, email, password: hash });
    await user.save();
    res.json({ message: "Register success" });
  } catch (err) {
    console.error("Register error:", err); 
    res.status(500).json({ error: "Internal Server Error" });
  }
}
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "missing fields" });
  }
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ error: "invalid email or password" });
  }
  const match = await brypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ error: "invalid email or password" });
  }
  const random = uuidv4();
  const apiKey = `mern-$${user._id}$-$${user.email}$-$${random}$`;
  user.apiKey = apiKey;
  await user.save();

  res.json({ message: "login successful", apiKey });
};
export default { register, login };
