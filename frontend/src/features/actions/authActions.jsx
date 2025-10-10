import { useDispatch } from "react-redux";
import { axiosInstance } from "../../config/axiosInstance"
import { addUser, removeUser } from "../reducers/authSlice";

export const userRegisterApi = (data)=>async(dispatch)=>{
        try {
            let response = await axiosInstance.post("/auth/register",data);
            if(response){
                dispatch(addUser(response.data.user));
            }
        } catch (error) {
            console.log("error in register user->",error);
            
        }
}

export const loginUserApi = (data) => async (dispatch) => {
  try {
    let response = await axiosInstance.post("/auth/login", data);
    if (response) {
      dispatch(addUser(response.data.user));
      console.log(response);
      
    }
  } catch (error) {
    console.log("error in login", error);
  }
};

export const logoutUserApi = (data)=>async(dispatch)=>{
  try {
    let response = await axiosInstance.post("/auth/logout")
    dispatch(removeUser())
    console.log("user logout");
    

  } catch (error) {
    console.log("error in user logout");
    
  }
}