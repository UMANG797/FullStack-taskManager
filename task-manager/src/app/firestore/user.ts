import { db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export const addUser = async (uid: string, email: string) => {
  await setDoc(doc(db, "users", uid), {
    uid,
    email: email,
    createdAt: serverTimestamp(),
  });
};
