const storyModel = require("../models/story.model");
const sendFiles = require("../Services/Storage.service");

const StoryUploadController = async (req, res) => {
    try {
          if (!req.files) {
    res.status(404).json({ message: "files not found" });
  }
  let uploadedUrl = await Promise.all(
    req.files.map(async (elem) => sendFiles(elem.buffer,"image"))
  );
  console.log(uploadedUrl);
  

  let newStory = await storyModel.create({
    url:uploadedUrl.map((elem)=>elem.url),
    user_id:req.user._id,
    expiresAt:new Date(Date.now()+24*60*60*1000),

  })

  res.status(201).json({
    message:"Story uploaded successfully",
    newStory
  })
    } catch (error) {
        console.log(error);
        
        res.status(400).json({
            message:"error in uploading story"
        })
    }
};

module.exports={StoryUploadController}
