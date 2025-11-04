import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from "firebase/auth"
import { initializeApp } from "firebase/app";
import{addDoc, collection, getFirestore} from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAYY85GK_nUFTG3M9MPaLGhH3yN3VTSjTI",
  authDomain: "netflix-clones-7b5f0.firebaseapp.com",
  projectId: "netflix-clones-7b5f0",
  storageBucket: "netflix-clones-7b5f0.firebasestorage.app",
  messagingSenderId: "709528162053",
  appId: "1:709528162053:web:818a21699ce9d2f96eb16c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const signup = async (name,email,password)=>{

    try{
     const res = await createUserWithEmailAndPassword(auth,email,password);
     const user = res.user;
     await addDoc(collection(db , "user") ,{
        uid:user.uid,
        name,
        authProvider:"local",
        email,
     });
    }
    catch(error){
        console.log(error);
        toast.error(error.code);
     }

}
const login = async(email,password)=>
{
    try{
    await signInWithEmailAndPassword(auth,email,password)

    }catch(error)
    {
     console.log(error);
     toast.error(error.code);
    }

}
const logout =()=>
{
    signOut(auth);
}

export {auth,db,login,signup,logout};
