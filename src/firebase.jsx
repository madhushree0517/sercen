// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCksYuunQOCrGl-rBKEfe1JxT3Vv7jdRaQ",
  authDomain: "sercen-89613.firebaseapp.com",
  projectId: "sercen-89613",
  storageBucket: "sercen-89613.firebasestorage.appspot.com",
  messagingSenderId: "862867170105",
  appId: "1:862867170105:web:b08d19c5455be538a93ee8",
  measurementId: "G-KYXQLFET1X"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Initialize Firebase
