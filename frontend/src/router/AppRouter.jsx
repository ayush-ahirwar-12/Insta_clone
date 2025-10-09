import React from 'react'
import { createBrowserRouter } from 'react-router'
import AuthLayout from '../Layout/AuthLayout'
import { RouterProvider } from 'react-router'
import HomeLayout from '../Layout/HomeLayout'
import HomePage from '../Pages/HomePage'
import ExplorePage from '../Pages/ExplorePage'
import MessageLayout from '../Layout/MessageLayout'
import MessagePage from '../Pages/MessagePage'
import ProtectedRoute from '../Components/AuthComponents.jsx/ProtectedRoute'
import { useSelector } from 'react-redux'

const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path:"/",
            element:<AuthLayout/>
        },
        {
            path:"/home",
            element:<ProtectedRoute/>,
            children:[
              {
                path:"",
                element:<HomeLayout/>,
                children:[
                  {
                path:"",
                element:<HomePage/>
              },
              {
                path:"explore",
                element:<ExplorePage/>
              },
              {
                path:"messages",
                element:<MessageLayout/>,
                children:[
                  {
                    path:"chat/:id/:name",
                    element:<MessagePage/>
                  }
                ]
              }
                ]
              },  
              
            ]
        }
    ])
  return (
    <RouterProvider router={router}/>
  )
}

export default AppRouter