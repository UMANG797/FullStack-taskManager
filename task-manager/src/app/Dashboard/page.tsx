"use client"


import { useSelector} from "react-redux";
import { useRouter } from "next/navigation";
import {    useDispatch } from "react-redux";
import { clearUser } from "../redux/authSlice";
import { auth } from "../firebase";
import { useEffect } from "react";
import { signOut } from "firebase/auth";


interface RootState {
  auth: {
    uid: string;
    email: string;
    role: string;
  };
}

export default function DashBoard()
{
       const dispatch=useDispatch();
    const router=useRouter();
    
     const reduxEmail = useSelector(
        (state: RootState) => state.auth
      );
   
     
    
      const logOut=async()=>{
         await signOut(auth);
        dispatch(clearUser());
      }
    return(<>
        <button onClick={logOut} className="text-2xl text-red px-4 py-2">Logout</button>
    </>)
}