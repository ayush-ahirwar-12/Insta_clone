import React from "react";
import { useParams } from "react-router";
import { CirclePlus } from "lucide-react";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { io } from "socket.io-client";
import { useEffect } from "react";
import { useState } from "react";

const MessagePage = () => {
  const { id, name } = useParams();
  const { user } = useSelector((state) => state.auth);
  const [SOCKET_ID, setSOCKET_ID] = useState(null);
  const [message, setmessage] = useState("");
  const [allMessages, setallMessages] = useState([])
  const socket = useMemo(() => io("http://localhost:3000"), [id]);

  const chatUsers = {
    roomId:[user._id,id].sort().join("_"),
    sender_id:user._id,
    receiver_id:id,
    SOCKET_ID
  }

  // This useEffect is used to establish the connection of the socket

  useEffect(()=>{
    const handleConnect = ()=>{
      console.log("connect with socket");
      
    }
    const handleTakeSid=(Sid)=>{
      setSOCKET_ID(Sid);
    }

    socket.on("connect",handleConnect);
    socket.on("take_sid",handleTakeSid);

    return ()=>{
      socket.off("connect",handleConnect);
      socket.off("take_sid",handleTakeSid);
      socket.disconnect();
    }
  },[socket])
// this useEffect will create the room for users
  useEffect(()=>{
    if(!SOCKET_ID) return;
    socket.emit("join-room",chatUsers);
  },[SOCKET_ID,socket])
  
  useEffect(()=>{
    const handleReceiveMsg=(msg)=>{
      setallMessages((prev)=>[...prev,msg]);
    }

    const handleLoadOldMsg=(message)=>{
      setallMessages(message);
      
    }
    

    socket.on("receive-msg",handleReceiveMsg)
    socket.on("load-old-messages",handleLoadOldMsg);

    return ()=>{
      socket.off("receive-msg",handleReceiveMsg);
      socket.off("load-old-messages",handleLoadOldMsg);


    }
  },[socket])


  const handleSentMsgs=()=>{
    if(message.trim()==="")return;
    let newMessage = {
      sender_id:user._id,
      receiver_id:id,
      text:message,
      roomId:chatUsers.roomId
    }
    socket.emit("send-msg",newMessage);
    setmessage("");

  }




  return (
    <div className="w-full h-full flex flex-col px-5 justify-between">
      <div className="flex gap-3 leading-5">
        <img className="w-10 h-10 rounded-full bg-red-100 " />
        <span>
          <h1 className="text-zinc-500">{name}</h1>
        </span>
      </div>
      <div>
        {allMessages.map((elem,i)=>{
          return <li key={i}>{elem.content}</li>
        })}
      </div>
      <div className="flex w-full gap-5">
        <CirclePlus />
        <input
          value={message}
          onChange={(e) => setmessage(e.target.value)}
          type="text"
          className="border border-zinc-600 rounded-full px-2 py-3 w-[80%]"
          placeholder="type.."
        />
        <button
          onClick={handleSentMsgs}
          className="border border-zinc-400 rounded-full px-5 py-1"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default MessagePage;
