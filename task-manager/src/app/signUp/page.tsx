"use client";

import { useState } from "react";
import { useCreateUserWithEmailAndPassword } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { useDispatch, useSelector } from "react-redux";
import { setUser,clearUser } from "../redux/authSlice";
import { addUser } from "@/app/firestore/user";

interface RootState {
  auth: {
    uid: string;
    email: string;
    role: string;
  };
}

export default function SignUp() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [createUserWithEmailAndPassword, , loading] =
    useCreateUserWithEmailAndPassword(auth);

  const dispatch = useDispatch();
  const reduxEmail = useSelector(
    (state: RootState) => state.auth.email
  );

  const SignUp = async () => {
    const res = await createUserWithEmailAndPassword(
      form.email,
      form.password
    );

    if (!res?.user) return;
    dispatch(clearUser());
    dispatch(
      setUser({
        uid: res.user.uid,
        email: res.user.email!,
      })
    );

    await addUser(res.user.uid, res.user.email!);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>SignUp</h1>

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

      <button onClick={SignUp}>SignUp</button>
      <div>{reduxEmail}</div>
    </div>
  );
}
