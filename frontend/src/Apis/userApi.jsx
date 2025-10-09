import { useSelector } from "react-redux";
import { axiosInstance } from "../config/axiosInstance"

export const getAllUsers = async(req,res)=>{
    try {
        let res = await axiosInstance.get("/user/allusers")
        if(res){
            return res.data.allusers;
        }
    } catch (error) {
        console.log("error in getalluserapi",error);
        
    }
}

