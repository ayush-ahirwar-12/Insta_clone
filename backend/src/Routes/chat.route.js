const express = require("express");
const authMiddleware = require("../Middlewares/auth.middleware");
const { getFollowerForChatController } = require("../Controllers/chat.controller");
const router = express.Router();

router.get("/getfollower",authMiddleware,getFollowerForChatController);





module.exports=router