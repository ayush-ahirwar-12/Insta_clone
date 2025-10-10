const express = require("express");
const authMiddleware = require("../Middlewares/auth.middleware");
const { StoryUploadController } = require("../Controllers/story.controller");
const upload = require("../config/multer");
const router = express.Router();

router.post("/uploadstory",authMiddleware,upload.array("images",5),StoryUploadController)




module.exports=router