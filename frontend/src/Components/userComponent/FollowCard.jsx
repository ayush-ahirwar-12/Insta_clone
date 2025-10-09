import React, { useState } from "react";
import { useSelector } from "react-redux";
import { axiosInstance } from "../../config/axiosInstance";

const FollowCard = ({ elem }) => {
  const [isFollow, setisFollow] = useState(true)

  const Follow = async()=>{
    try {
        let res = await axiosInstance.post(`/user/followuser/${elem._id}`)
        if(res){
            setisFollow(false)

            console.log("followed");
            
        }
    } catch (error) {
        console.log("error in followuser->",error);
        
    }
      
    }

    const unFollow = async()=>{
    try {
        let res = await axiosInstance.post(`/user/unfollowuser/${elem._id}`)
        if(res){
            setisFollow(true)      
            console.log("unfollowed");
                  
        }
    } catch (error) {
        console.log("error in followuser->",error);
        
    }
      
    }
  
  return (
    <div className="w-full h-20 flex items-center justify-between px-5 pr-10">
      <div className="flex gap-3 leading-5">
        <img className="w-10 h-10 rounded-full bg-red-100 " />
        <span>
          <h1 className="font-bold text-1xl">{elem.userName}</h1>
          <h1 className="text-zinc-500">{elem.fullName}</h1>
        </span>
      </div>
      {isFollow?
      <button onClick={Follow} className="px-2 py-1 bg-blue-700 rounded duration-150 active:scale-[0.8]">Follow</button>:
      <button onClick={unFollow} className="px-2 py-1 bg-blue-700 rounded duration-150 active:scale-[0.8]">UnFollow</button>


      }
    </div>
  );
};

export default FollowCard;
