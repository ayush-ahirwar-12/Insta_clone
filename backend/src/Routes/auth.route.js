const express = require("express")
const router = express.Router();
const controllers = require("../Controllers/auth.controller")
const jwt = require("jsonwebtoken");
const authMiddleware = require("../Middlewares/auth.middleware");



router.get("/me", authMiddleware, (req, res) => {
  return res.status(200).json({
    message: "Cuurent loggedin user",
    user: req.user,
  });
});

router.post("/register",controllers.registerUser);
router.post("/login",controllers.loginUser)
router.post("/logout",controllers.logoutUser)
router.post("/forgot-password",controllers.forgotPassword)
router.get("/reset-password/:token",controllers.resetPassword)
router.post("/update-password/:id",controllers.updatePassword)









module.exports=router;