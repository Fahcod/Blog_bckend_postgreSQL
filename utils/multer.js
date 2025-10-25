import multer from "multer";
// THE LOGIC TO UPLOAD AND STORE ALL OUR FILES ON THE SERVER
const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        cb(null,`${file.fieldname}_${Date.now()}_${file.originalname}`)
    }
});

const uploader = multer({storage:storage});

export {uploader}