const userModel = require("../models/auth.model");
const postModel = require("../models/post.model");
const sendFiles = require("../Services/Storage.service");

const PostUploader = async (req, res) => {
  try {
    const { location, caption, tags } = req.body;
    if (!req.files) {
      res.status(404).json({
        message: "image is required",
      });
    }
    let uploadedUrlarr = await Promise.all(
      req.files.map((elem) => sendFiles(elem.buffer, elem.originalname))
    );
    console.log(uploadedUrlarr);

    let newPost = await postModel.create({
      user_id: req.user._id,
      location,
      caption,
      imageUrl: uploadedUrlarr.map((elem) => elem.url),
      tags,
    });

    if (!newPost) {
      res.status(400).json({ message: "error in creating new post" });
    }

    const user = await userModel.findById(req.user._id);
    if (!user) {
      res.status(404).json({ message: "user not found" });
    }
    user.posts.push(newPost._id);
    await user.save();

    res.status(201).json({
      message: "post created successfully",
      newpost: newPost,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in creating post-->", error);
  }
};

const postDelete = async (req, res) => {
  try {
    const post_id = req.params.post_id;
    if (!post_id) {
      return res.status(404).json({
        message: " post id not found",
      });
    }
    const post = await postModel.findByIdAndDelete(post_id);
    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }
    return res.status(200).json({ message: "post deleted successfully" });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in creating post-->", error);
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await postModel.find();
    if (!posts) {
      return res.status(404).json({ message: "post not found" });
    }
    return res
      .status(200)
      .json({ message: "post fetched successfully", posts });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in fetching post-->", error);
  }
};

const getPostofCurrentUser = async (req, res) => {
  try {
    const { _id } = req.user;
    if (!_id) {
      return res.status(404).json({ message: "user id not found" });
    }
    let loggedinUserPosts = await userModel
      .findById(req.user._id)
      .populate("posts");

    return res.status(200).json({
      message: "User posts found",
      userPosts: loggedinUserPosts,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in fetching currentUser post-->", error);
  }
};

const updatePost = async (req, res) => {
  try {
    const { post_id, location, tags, caption, url } = req.body;
    const updatePost = await postModel.findByIdAndUpdate(
      { _id: post_id },
      {
        location,
        caption,
        imageUrl: url,
        tags,
      },
      {
        new: true,
      }
    );
    if (!updatePost) {
      return res
        .status(400)
        .json({ message: "bad request , error in update post" });
    }
    return res.status(200).json({
      message: "post updated successfully",
      updated: updatePost,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in updating post-->", error);
  }
};

const likePost = async (req, res) => {
  try {
    const post_id = req.params.post_id;
    
    if (!post_id) {
      return res.status(404).json({
        message: "post id not found",
      });
    }
    const currentPost = await postModel.findById(post_id);
    if (!currentPost) {
      return res.status(404).json({ message: "post not found" });
    }
    currentPost.likes.push(req.user._id);
    currentPost.save();
    return res.status(200).json({ message: "post liked" });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in liking post-->", error);
  }
};

const unlikePost = async(req,res)=>{
  try {
    const post_id = req.params.post_id;
  if (!post_id) {
      return res.status(404).json({
        message: "post id not found",
      });
    }
    const currentPost = await postModel.findById(post_id);
    if (!currentPost) {
      return res.status(404).json({ message: "post not found" });
    }
    currentPost.likes.splice(req.user._id,1)
    currentPost.save();
    return res.status(200).json({ message: "post unliked" });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error in unliking post-->", error);
  }


}

module.exports = {
  PostUploader,
  postDelete,
  getAllPosts,
  getPostofCurrentUser,
  updatePost,
  likePost,
  unlikePost
};
