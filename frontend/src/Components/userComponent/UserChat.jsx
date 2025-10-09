import React from 'react'
import { useNavigate } from 'react-router';

const UserChat = ({elem}) => {
  const navigate = useNavigate();
  return (
<div onClick={()=>{
  navigate(`/home/messages/chat/${elem._id}/${elem.fullName}`);
}}  className="w-full h-20 flex items-center justify-between px-5 pr-10">
      <div className="flex gap-3 leading-5">
        <img className="w-10 h-10 rounded-full bg-red-100 " />
        <span>
          <h1 className="text-zinc-500">{elem.fullName}</h1>
        </span>
      </div>
      
    </div>  )
}

export default UserChat;