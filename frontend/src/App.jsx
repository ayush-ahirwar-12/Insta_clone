import React, { useEffect } from 'react'
import AppRouter from './router/AppRouter'
import { useDispatch } from 'react-redux'
import { axiosInstance } from './config/axiosInstance';
import { addUser } from './features/reducers/authSlice';


const App = () => {
  const dispatch = useDispatch();

  useEffect(()=>{
    (async ()=>{
      let res = await axiosInstance.get("/auth/me");
      if(res){
        dispatch(addUser(res.data.user))
      }
    })();
  },[dispatch])
  return (
    <div className='w-screen h-screen bg-black'>
      <AppRouter/>
    </div>
  )
}

export default App