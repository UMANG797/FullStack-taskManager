import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB6TqnxXTlW7KRS5C666wHzerdxDVUnewI",
  authDomain: "learning-e235f.firebaseapp.com",
  projectId: "learning-e235f",
  storageBucket: "learning-e235f.firebasestorage.app",
  messagingSenderId: "454458899450",
  appId: "1:454458899450:web:a1a5e4eb62b3defc1c8243",
  measurementId: "G-6YPBEFEDP8",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { auth, db };
