import React, { useEffect, useState } from 'react'
import RegisterUser from '../Components/AuthComponents.jsx/RegisterUser'
import LoginUser from '../Components/AuthComponents.jsx/LoginUser'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'

const AuthLayout = () => {
    const [Toggle, setToggle] = useState(true)
    const {user,isLoggedIn} = useSelector((state)=>state.auth)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(()=>{
      if(user!==null && isLoggedIn){
          navigate("/home")
      }
    },[user,isLoggedIn])
  return (
    <div className='w-full h-screen'>
        {Toggle?(<RegisterUser setToggle={setToggle}/>):(<LoginUser setToggle={setToggle}/>)}
    </div>
    
  )
}

export default AuthLayout