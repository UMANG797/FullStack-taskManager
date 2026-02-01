"use client"

import {useState} from 'react';

import { useSignInWithEmailAndPassword } from 'react-firebase-hooks/auth';
import { useDispatch , useSelector } from 'react-redux';
import { setUser,clearUser } from '../redux/authSlice';
import {auth} from '../firebase';


interface RootState {
  auth: {
    uid: string;
    email: string;
    role: string;
  };
}

export default function LoginPage()
{

    const dispatch=useDispatch();
    const [form,setForm]=useState({
        email:"",
        password:""
    })

    const [SignInWithEmailAndPassword]=useSignInWithEmailAndPassword(auth);
            const reduxEmail = useSelector(
                (state: RootState) => state.auth.email
  );
    const Login=async ()=>{
        const res=await SignInWithEmailAndPassword(form.email,form.password);
        if(!res?.user)
        {
            console.log("Login failed");
            return;
        }
        dispatch(clearUser());
 
            dispatch(
                  setUser({
                    uid: res.user.uid,
                    email: res.user.email!,
                  })
                );
               
             
    }
    return(<>
    <div>
        <h1 className='text-center'>Login Page</h1>
         <input
        type="email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button onClick={Login}>Login</button>
      <div>{reduxEmail}</div>
    </div>
    </>)
}