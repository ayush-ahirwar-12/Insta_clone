require("dotenv").config();
const app = require("./src/app");
const connectDb = require("./src/db/db");
const cors = require("cors");

const http = require("http");
const socketIo = require("socket.io");
const chatModel = require("./src/models/chat.model");
const server = http.createServer(app);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const onlineUsers = [];

io.on("connect", (socket) => {
  console.log("new user connected-->", socket.id); //establishes the connection of socket

  socket.emit("take_sid", socket.id); //send the socketId to the frontend

  socket.on("join-room", async (chatUsers) => {
    socket.join(chatUsers.roomId); //it will create room
    if (chatUsers.SOCKET_ID) {
      onlineUsers.push(chatUsers.SOCKET_ID);
    }
    let restMessage = await chatModel.find({ room_id: chatUsers.roomId }); //to find the messages
    console.log("user joined with room Id->", chatUsers.roomId);
    socket.emit("load-old-messages", restMessage);
  });
  socket.on("send-msg",async(msg)=>{
    console.log("incoming-msg",msg.text);
    let newMessage = await chatModel.create({
      sender_id:msg.sender_id,
      receiver_id:msg.receiver_id,
      room_id:msg.roomId,
      content:msg.text
    });
    io.to(msg.roomId).emit("receive-msg",newMessage);
    socket.emit("receive-msg",newMessage)
    
  })

  socket.on("disconnect",()=>{
    console.log("user disconnected");
    
  })
});

server.listen(3000, () => {
  console.log("server connected to port 3000");
  connectDb();
});
