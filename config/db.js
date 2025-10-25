import { Pool } from "pg";

const pool = new Pool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    database:process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT || 5432,
});

// the function to connect to the database
const connectDB = async () =>{
    try {
    
        await pool.connect();
        console.log('DB Connected successfuly 🎉')
        
    } catch (error) {
        console.log(`Error connecting to Database: ${error}`);
    }
}

export {pool,connectDB}