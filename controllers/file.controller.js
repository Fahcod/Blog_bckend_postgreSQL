// this is where we handle all our files

const uploadFile = async (req,res) =>{
    try {
    const fileURL = `http://192.168.1.201:3200/api/v1/assets/${req.file.filename}`
    res.status(201).json({
        message:"File uploaded successfully",
        file_url:fileURL
    });
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal server error"})
    }
}

export {uploadFile}