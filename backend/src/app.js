const express = require("express");
const cookie = require("cookie-parser")
const authRouter = require("./Routes/auth.route")
const path = require("path");
const cors = require("cors")
const postRouter = require("../src/Routes/post.route")
const userRouter = require("./Routes/user.route")
const chatRouter = require("./Routes/chat.route")
const storyRouter = require("./Routes/story.route")

const app = express();
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))




app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookie());

app.use(express.json());



app.use("/api/auth",authRouter)

app.use("/api/post",postRouter);

app.use("/api/user",userRouter)

app.use("/api/chat",chatRouter)

app.use("/api/story",storyRouter)









module.exports=app;


