"use client";

import { Provider, useDispatch } from "react-redux";
import { store } from "./redux/store";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { setUser, clearUser } from "./redux/authSlice";

function AuthListener({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    console.log("AuthListener mounted");

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth state changed:", user);

      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email!,
          })
        );
      } else {
        dispatch(clearUser());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <>{children}</>;
}

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <AuthListener>{children}</AuthListener>
    </Provider>
  );
}
