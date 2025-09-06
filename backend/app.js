import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import user from "./routes/user.js";
import post from "./routes/post.js";

dotenv.config();
const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.use("/users", user);
app.use("/posts", post);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
