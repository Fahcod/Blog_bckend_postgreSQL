import express from "express";
import {uploader} from "../utils/multer.js"
import { uploadFile } from "../controllers/file.controller.js";

const fileRouter = express.Router();

fileRouter.post('/upload',uploader.single("file"),uploadFile)

export default fileRouter;