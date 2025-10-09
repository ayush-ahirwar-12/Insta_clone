require("dotenv").config();
const app = require("./src/app")
const connectDb = require("./src/db/db")
const cors = require("cors")

const http = require("http")
const socketIo = require("socket.io")
const server = http.createServer(app);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
)


const io = socketIo(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true,
    }
});


const onlineUsers=[];

io.on("connection",(socket)=>{
    console.log("user connected",socket.id);
    socket.emit("take_SID",socket.id)
    socket.on("join-room",(chatUsers)=>{
        socket.join(chatUsers.roomId)
        if(chatUsers.SOCKET_ID){
        onlineUsers.push(chatUsers.SOCKET_ID)
    }
    console.log("user joined with room id",chatUsers.roomId);
    })
    
    
    
    
})




server.listen(3000,()=>{
    console.log("server connected to port 3000");
    connectDb();
});