const express = require("express");
const { followUserController, unfollowUserController, blockUserController, allUserController } = require("../Controllers/user.controller");
const authMiddleware = require("../Middlewares/auth.middleware");
const router = express.Router();

router.post("/followuser/:user_id",authMiddleware,followUserController);
router.post("/unfollowuser/:user_id",authMiddleware,unfollowUserController);
router.get("/blockuser/:user_id",authMiddleware,blockUserController);
router.get("/allusers",authMiddleware,allUserController);


















module.exports=router;