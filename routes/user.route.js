import express from "express";
import { check } from "express-validator";
import { loginUser, userSignup } from "../controllers/user.controller.js";

const userRouter = express.Router();

// validate form data for user signup
const validateSignupData = [
check('fullname').notEmpty().withMessage("Fullname is required"),
check('email').notEmpty().withMessage("Email is required").isEmail()
.withMessage("Please enter a valid email"),
check('username').notEmpty().withMessage("Username is required")
.isLength({max:60}).withMessage("Username is too long"),
check('password').notEmpty().withMessage("Password is required")
.isLength({min:10})
.withMessage("Password should atleast be 10 characters long")
];

// validate form data for user signup
const validateLoginData = [
check('email').notEmpty().withMessage("Email is required").isEmail()
.withMessage("Please enter a valid email"),
check('password').notEmpty().withMessage("Password is required")
.isLength({min:10})
.withMessage("Password should atleast be 10 characters long")
];

userRouter.post('/signup',validateSignupData,userSignup);
userRouter.post('/login',validateLoginData,loginUser)



export default userRouter;