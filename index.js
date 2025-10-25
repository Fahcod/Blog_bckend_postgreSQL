import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/user.route.js";
import fileRouter from "./routes/file.route.js";
import cookieParser from "cookie-parser";
import postRouter from "./routes/posts.route.js";
import commentRouter from "./routes/comments.route.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

// entry route
app.get('/',(req,res)=>{
    res.send("The server is running")
})

const PORT = process.env.PORT;

// connect the db
connectDB();

// include all the routers
app.use('/api/v1/user',userRouter);
app.use('/api/v1/files',fileRouter);
app.use('/api/v1/assets',express.static("uploads"));
app.use('/api/v1/posts',postRouter);
app.use('/api/v1/comments',commentRouter)

app.listen(PORT,()=>{
    console.log(`The server started on port: ${PORT}`)
});