import React from 'react'
import { Outlet } from 'react-router'
import { axiosInstance } from '../config/axiosInstance'
import { useEffect } from 'react'
import { useState } from 'react'
import UserChat from '../Components/userComponent/userChat'

const MessageLayout = () => {
  const [allFollowing, setallFollowing] = useState(null)
  const getFollowing=async()=>{
    try {
          let res = await axiosInstance.get("/chat/getfollower");
    if(res){
      
      setallFollowing(res.data.allFollowing.following);
    }
    } catch (error) {
      console.log(error);
      
    }
  }
  useEffect(()=>{
    getFollowing();
  },[])
  return (
    <div className='text-white flex w-full h-screen'>
        <aside className='w-[25%] h-full border-r border-zinc-600'>
          {allFollowing?.map((elem,i)=>{
            return <UserChat key={i} elem={elem}/>
          }) }
        </aside>
        <div className='w-[75%] h-full'>
            <Outlet />
        </div>
    </div>
  )
}

export default MessageLayout