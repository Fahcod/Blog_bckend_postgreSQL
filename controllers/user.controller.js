import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";
import { validationResult } from "express-validator";

// the function to create a jwt token
const createAccessToken = (id) =>{
    return jwt.sign({id},process.env.ACCESS_KEY,{expiresIn:'30d'})
}

// the function to check whether a user exists by email
const checkUserExists = async (user_email)=>{
try {
    // check if the user already exists
    const checkSQL = "SELECT * FROM users WHERE email = $1";
    const result = await pool.query(checkSQL,[user_email]);
    if(result.rows.length > 0){
        return true
    }else{
        return false
    }
} catch (error) {
    console.log(error);
    throw error
}
}

// THE ENDPOINT FOR USER SIGNUP
const userSignup = async (req,res) =>{
try {
// extract form data
const {fullname,username,email,password} = req.body;
// check for errors
const errors = validationResult(req);
if(!errors.isEmpty()){
    return res.status(422).json({message:"Please fill in all form fields",errors:errors.array})
}
// CHECK IF USER EXISTS ALREADY
const checkUser = await checkUserExists(email);
if(checkUser){
    return res.status(400).json({message:"This email is already taken"})
}
// hash the user password
const salt = await bcrypt.genSalt(10);
const hashed_pwd = await bcrypt.hash(password,salt);

// create the user
const SQL = "INSERT INTO users (fullname,username,email,password) VALUES ($1,$2,$3,$4) RETURNING *";
const result = await pool.query(SQL,[fullname,username,email,hashed_pwd]);

const user = result.rows[0];
// create the jwt token
const token = createAccessToken(user.id);
res.status(201).json({token:token})
    
} catch (error) {
    console.log(error);
    res.status(500).json({message:"Internal server error"})
}
}

// THE ENDPOINT FOR USER LOGIN
const loginUser = async (req,res)=>{
    try {
    // extract the form data
    const {email,password} = req.body;
    // check validity
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(422).json({message:"Please fill in all form fields",errors:errors.array})
    }
    // check if the user exists
    const checkSQL = "SELECT * FROM users WHERE email = $1";
    const result = await pool.query(checkSQL,[email]);
    if(result.rows.length === 0){
        return res.status(404).json({message:"User does not exist"})
    }
    // else, get the user
    const user = result.rows[0];
    // compare the passwords
    const passwordCheck = await bcrypt.compare(password,user.password);
    if(!passwordCheck){
        return res.status(401).json({message:"Wrong password"})
    }

    // create the jwt token
    const token = createAccessToken(user.id);
    res.status(201).json({token:token})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal server error"})
    }
}

export {userSignup,loginUser}