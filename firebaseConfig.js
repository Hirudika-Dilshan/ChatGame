// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// ===== 💻 OUR "EASY STACK" IMPORTS =====
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// =======================================


// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDiwR66IlHA831FuAhPvXkSPDgsybh-34g",
  authDomain: "chatapp-7cea3.firebaseapp.com",
  projectId: "chatapp-7cea3",
  storageBucket: "chatapp-7cea3.firebasestorage.app",
  messagingSenderId: "981491283893",
  appId: "1:981491283893:web:aaf2aea5166fbd62a30bfc",
  measurementId: "G-BE7QYCMV99"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ===== ⚡️ INITIALIZE OUR SERVICES and EXPORT =====
// We export these so we can use them anywhere in our app
export const auth = getAuth(app);
export const firestore = getFirestore(app);
// ================================================