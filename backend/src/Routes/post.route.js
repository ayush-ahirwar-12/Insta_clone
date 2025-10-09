const express = require("express");
const { PostUploader, postDelete, getAllPosts, getPostofCurrentUser, updatePost, likePost, unlikePost } = require("../Controllers/post.controller");
const authMiddleware = require("../Middlewares/auth.middleware");
const upload = require("../config/multer");
const router = express.Router();




router.post("/create-post",authMiddleware,upload.array("images",5),PostUploader);
router.get("/delete/:post_id",authMiddleware,postDelete);
router.get("/allposts",getAllPosts);
router.get("/currentuserpost",authMiddleware,getPostofCurrentUser)
router.post("/update",authMiddleware,updatePost)
router.get("/likepost/:post_id",authMiddleware,likePost)
router.get("/unlikepost/:post_id",authMiddleware,unlikePost)





module.exports=router;