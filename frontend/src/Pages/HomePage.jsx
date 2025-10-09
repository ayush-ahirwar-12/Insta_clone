import React from "react";
import { useSelector } from "react-redux";
import FollowCard from "../Components/userComponent/FollowCard";
import { getAllUsers } from "../Apis/userApi";
import { useEffect } from "react";
import { useState } from "react";

const HomePage = () => {
  const [allUser, setallUser] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const FetchAllUsers = async () => {
    try {
      let res = await getAllUsers();
      
      
      if (res) {
        setallUser(res);

      }
      
    } catch (error) {
      console.log("error in getting all users->", error);
    }
  };
  


  useEffect(()=>{
    FetchAllUsers();
  },[])
  return (
    <div className="text-white flex">
      <div className="w-[70%] h-screen ">Feed</div>
      <div className="h-screen w-[30%]">
        <div className="w-full h-[10%] flex items-center px-5 gap-3 leading-5">
          <img className="w-10 h-10 rounded-full bg-red-100" />
          <div>
            <h1 className="font-bold text-1xl">{user?.userName}</h1>
            <h1 className="text-zinc-500">{user?.fullName}</h1>
          </div>
        </div>
        <div className="w-full h-[90%]">
          <h1 className="ml-5 text-zinc-500">Suggested for you</h1>
          {allUser?allUser.map((elem,i)=><FollowCard key={i} elem={elem}/>):"There is no any user"}

          
        </div>
      </div>
    </div>
  );
};

export default HomePage;
