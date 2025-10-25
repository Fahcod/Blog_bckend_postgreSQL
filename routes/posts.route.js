import express from "express";
import { createPost, fetchPosts } from "../controllers/posts.controller.js";

const postRouter = express.Router();

postRouter.post('/create',createPost);
postRouter.get('/get',fetchPosts)

export default postRouter;