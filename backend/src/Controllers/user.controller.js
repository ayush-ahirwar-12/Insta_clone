const userModel = require("../models/auth.model");

const followUserController = async(req,res)=>{
    try {
        let user_id = req.params.user_id;
        

    if (!user_id)
      return res.status(404).json({
        message: "User id not found",
      });

    let currentUser = await userModel.findById(req.user._id);
    
    currentUser.following.push(user_id);
    currentUser.save();

    let followedUser = await userModel.findById(user_id);
    followedUser.followers.push(req.user._id);
    followedUser.save();

    return res.status(200).json({
      message: "Followed",
    });
        
    } catch (error) {
        console.log(error);
        
       return res.status(500).json({
      message: "internal server error",
    });        
    }
    
}

const unfollowUserController = async(req,res)=>{
    try {
        let user_id = req.params.user_id;
        

    if (!user_id)
      return res.status(404).json({
        message: "User id not found",
      });

    let currentUser = await userModel.findById(req.user._id);
    
    currentUser.following.splice(user_id,1);
    currentUser.save();

    let followedUser = await userModel.findById(user_id);
    followedUser.followers.splice(req.user._id,1);
    followedUser.save();

    return res.status(200).json({
      message: "unFollowed",
    });
        
    } catch (error) {
        console.log(error);
        
       return res.status(500).json({
      message: "internal server error",
    });        
    }
    
}

const blockUserController = async(req,res)=>{
    try {
        let user_id = req.params.user_id;
        

    if (!user_id)
      return res.status(404).json({
        message: "User id not found",
      });

    let currentUser = await userModel.findById(req.user._id);
    if(currentUser.block.includes(user_id)){
      return res.status(200).json({message:"already blocked"});
    }
    
    currentUser.block.push(user_id);
    currentUser.save();



    return res.status(200).json({
      message: "blocked",
    });
        
    } catch (error) {
        console.log(error);
        
       return res.status(500).json({
      message: "internal server error",
    });        
    }
    
}

const allUserController = async(req,res)=>{
  try {
      const currentuser = req.user.id;
      if(!currentuser){
        res.status(404).json({
          message:"Current user not found"
        })
      }
  const otherUsers = await userModel.find({_id:{$ne:currentuser}});
  res.status(200).json({
    message:"user fetched successfully",
    allusers:otherUsers
  })
  } catch (error) {
    console.log(error);
        
       return res.status(500).json({
      message: "internal server error",
  })
}
}



module.exports={followUserController,unfollowUserController,blockUserController,allUserController};