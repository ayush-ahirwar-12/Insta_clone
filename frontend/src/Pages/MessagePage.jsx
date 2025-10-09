import React from 'react'
import { useParams } from 'react-router'
import { CirclePlus } from 'lucide-react';
import { useSelector } from "react-redux";
import { useMemo } from 'react';
import { io } from "socket.io-client";
import { useEffect } from 'react';
import { useState } from 'react';

const MessagePage = () => {
  const {id,name} = useParams();
  const { user } = useSelector((state) => state.auth);
  const [SOCKET_ID, setSOCKET_ID] = useState(null)
const socket = useMemo(()=>io("http://localhost:3000"),[]);

const chatUsers = {
  roomId:[user._id,id].sort().join("_"),
  sender_id:user._id,
  receiver_id:id,
  SOCKET_ID
}


useEffect(()=>{
  socket.on("connect",()=>{
    console.log("connect with socket");
    
  })
  socket.on("take_SID",(SID)=>{
    setSOCKET_ID(SID)
  });

  return ()=>{
    socket.on("disconnect",()=>{
      console.log("user disconnected");
      
    })
  }

},[])

useEffect(()=>{
  socket.emit("join-room",chatUsers)
},[SOCKET_ID])








  return (
  <div className="w-full h-full flex flex-col px-5 justify-between">
      <div className="flex gap-3 leading-5">
        <img className="w-10 h-10 rounded-full bg-red-100 " />
        <span>
          <h1 className="text-zinc-500">{name}</h1>
        </span>
      </div>
      <div>
        <h1>messages</h1>
      </div>
      <div className='flex w-full bg-red-900'>
        <CirclePlus />
        <input type="text" className='border border-zinc-600 rounded-full px-2 py-3 w-[80%]' placeholder='type..' />
      </div>
      
    </div>  )
}

export default MessagePage