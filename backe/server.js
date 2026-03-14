const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();

app.use(cors());

const storage = multer.diskStorage({
destination: function(req,file,cb){
cb(null,"upload/");
},
filename: function(req,file,cb){
cb(null,Date.now()+"-"+file.originalname);
}
});

const upload = multer({storage:storage});

app.post("/upload",upload.single("image"),(req,res)=>{
res.send("Image uploaded successfully");
});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});