import { pool } from "../config/db.js";
// this is where we handle all posts


// CREATE A POST
const createPost = async (req,res)=>{
    try {
    // extract form data
    const {title,description,image} = req.body;
    // const {user_id} = req.user;

    // Create a new post
    const createSQL = "INSERT INTO posts (title,author_id,image,description) VALUES ($1,$2,$3,$4) RETURNING *";
    const result = await pool.query(createSQL,[title,1,image,description]);

    const post = result.rows[0];

    res.status(201).json({message:"Post added successfully",post:post});
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal server error"})
    }
}

// FETCH ALL POSTS
const fetchPosts = async (req,res)=>{
    try {
    const SQL = "SELECT username AS author_name,profile_pic AS author_profile FROM users INNER JOIN posts ON users.id=posts.author_id";
    const result = await pool.query(SQL);

    res.status(200).json({data:result.rows})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal server error"})
    }
}


export {createPost,fetchPosts}