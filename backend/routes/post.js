import express from "express";
import { createPost, updatePost } from "../controllers/post_controller.js";
import auth from "../middleware/auth.js";

const router = express.Router();
router.post("/", auth, createPost);
router.put("/:id", auth, updatePost);
export default router;
