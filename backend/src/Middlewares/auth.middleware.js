const userModel = require("../models/auth.model");
const cacheClient = require("../Services/Cache.Service");
const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      res.status(404).json({
        message: "token not found",
      });
    }
    const isblacklisted = await cacheClient.get(token);
    if (isblacklisted) {
      res.status(422).json({
        message: "token is blacklisted",
      });
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    
    if (!decode) {
      res.status(422).json({
        message: "Invalid token",
      });
    }
    const user = await userModel.findById(decode.id);
    

    req.user = user;
    next();
  } catch (error) {
    res.status(400).json({
      message: "Internal server error",
    });
    console.log("error-->", error);
  }
};

module.exports = authMiddleware;
