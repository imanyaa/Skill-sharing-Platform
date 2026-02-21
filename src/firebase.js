// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyACRooo-4uMi-D2We0GvfOyf1t3WBtAKHU",
  authDomain: "skill-sharing-platform-39f6f.firebaseapp.com",
  projectId: "skill-sharing-platform-39f6f",
  storageBucket: "skill-sharing-platform-39f6f.appspot.com",
  messagingSenderId: "893826054360",
  appId: "1:893826054360:web:5ec7c68de84aff71533fad",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;
