const userModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cacheClient = require("../Services/Cache.Service");
const { sendMail } = require("../Services/Mail.Service");
const { emailTempelate } = require("../utils/emailTempelate");

const registerUser = async (req, res) => {
  try {
    const { userName, fullName, email, password, mobile } = req.body;
    if (!userName || !fullName || !password) {
      return res.status(409).json({
        message: "all fields required",
      });
    }
    const userAlreadyExist = await userModel.findOne({
      $or: [{ email }, { userName }, { mobile }],
    });
    if (userAlreadyExist) {
      return res.status(400).json({
        message: "User already exists",
      });
    }
    const user = await userModel.create({
      userName: userName,
      fullName: fullName,
      email: email,
      password: password,
      mobile: mobile,
    });
    if (!user) {
      return res.status(400).json({
        message: "error in user creation",
      });
    }
    const token = user.jwtTokenGeneration();
    res.cookie("token", token);
    return res.status(201).json({
      message: "user created successfully",
      user: user,
    });
  } catch (error) {
    console.log(error);

    return res.status(400).json({
      message: "Internal server error",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { userName, mobile, password, email } = req.body;
    const user = await userModel.findOne({
      $or: [{ email }, { userName }, { mobile }],
    });
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    const decrypt = await user.comparePassword(password);

    if (!decrypt) {
      return res.status(401).json({
        message: "invalid credentials",
      });
    }

    const token = user.jwtTokenGeneration();
    res.cookie("token", token);
    res.status(200).json({
      message: "user logged in",
      user: user,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error-->", error);
  }
};

const logoutUser = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      res.status(404).json({
        message: "token not found",
      });
    }
    await cacheClient.set(token, "blacklisted");
    res.clearCookie("token");
    res.status(200).json({
      message: "user logout successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error-->", error);
  }
};

const forgotPassword = async (req, res) => {
  try {
    let { email, mobile } = req.body;

    let user = await userModel.findOne({
      $or: [{ email }, { mobile }],
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    let rawToken = jwt.sign({ id: user._id }, process.env.JWT_RAW_SECRET, {
      expiresIn: "30m",
    });

    let resetLink = `http://localhost:3000/api/auth/reset-password/${rawToken}`;

    let resetTemplate = emailTempelate({ username: user.userName, resetLink });

    let res = await sendMail(
      "ahirwarayush12@gmail.com",
      "Reset password",
      resetTemplate
    );

    console.log(res);

    return res.send("ok");
  } catch (error) {
    console.log("error in fp->", error);

    return res.status(500).json({
      message: "Internal server error",
      error: error,
    });
  }
};

const resetPassword = async(req,res)=>{
try {
    const rawtoken = req.params.token;
  if(!rawtoken){
    res.status(404).json({
      message:"token not found"
    })
  }
  const decode = jwt.verify(rawtoken,process.env.JWT_RAW_SECRET)
  res.render("index.ejs",{user_id:decode.id})
} catch (error) {
  console.log("error in resetpassword-->",error);
  
}
}

const updatePassword = async(req,res)=>{
  const password = req.body.password;
  const id = req.params.id;
  console.log(password,id);
  
  const hashedpassword = await bcrypt.hash(password,10);
  const user = await userModel.findByIdAndUpdate(id,{password:hashedpassword});
  return res.send("ok")

}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  updatePassword,
};
