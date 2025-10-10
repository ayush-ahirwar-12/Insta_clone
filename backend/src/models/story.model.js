const mongoose = require("mongoose");
const storySchema = new mongoose.Schema({
   url:[{
    type:String,
    required:true
   }] ,
   user_id:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
   },
   expiresAt:{
    type:Date,
    required:true
   },
   viewedBy:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
   }],


},{
    timestamps:true
})

storySchema.index({expiresAt:1},{expireAfterSeconds:86400});

const storyModel = mongoose.model("story",storySchema)

module.exports=storyModel;