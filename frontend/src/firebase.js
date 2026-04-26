import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBr7nxsVIlnm9Lff049yiMaOhiC6_0HwFo",
  authDomain: "medinest-b36aa.firebaseapp.com",
  projectId: "medinest-b36aa",
  storageBucket: "medinest-b36aa.firebasestorage.app",
  messagingSenderId: "988122246055",
  appId: "1:988122246055:web:194f8e77adf2621d1e2482",
  measurementId: "G-Y8MDB0HYY4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export { signInWithPopup };