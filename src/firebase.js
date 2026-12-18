import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyD5b7S7uIA-tM7DuNawtO8Rcm2tcsey-Ts",
  authDomain: "netflix-clone-e8ac4.firebaseapp.com",
  projectId: "netflix-clone-e8ac4",
  storageBucket: "netflix-clone-e8ac4.firebasestorage.app",
  messagingSenderId: "572964152585",
  appId: "1:572964152585:web:586396f9a13aa39ecd1fd8",
  measurementId: "G-7DHH29SKJ4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)

const signup = async (name,email,password)=>{
   try {
    const res= await createUserWithEmailAndPassword(auth,email,password)
    const user = res.user;
    await addDoc(collection(db, "user"),{
        uid: user.uid,
        name,
        authProvider: "local",
        email,
    })
   } catch (error) {
      console.log(error)
      toast.error(error.code.split('/')[1].split('-').join(" "))
   }
}

const login = async (email,password)=>{
    try {
       await signInWithEmailAndPassword(auth,email,password) 
    } catch (error) {
        console.log(error)
      toast.error(error.code.split('/')[1].split('-').join(" "))
       
         
    }
}
const logout = ()=>{
    signOut(auth)
}
export {auth,db,login,signup,logout}