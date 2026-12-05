import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,updateProfile,onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore,doc,setDoc,getDoc,serverTimestamp,collection,addDoc,getDocs,query,where,onSnapshot,deleteDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyCRnmlB7ZVOJI6j-o5SLgl23SrOdootfLg",authDomain:"face-love-7fcdf.firebaseapp.com",projectId:"face-love-7fcdf",storageBucket:"face-love-7fcdf.firebasestorage.app",messagingSenderId:"230292945622",appId:"1:230292945622:web:95b13891d08a707c76e777",measurementId:"G-FG742JJF3Y"};
const app=initializeApp(firebaseConfig);export const auth=getAuth(app);export const db=getFirestore(app);
export {createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,updateProfile,onAuthStateChanged,doc,setDoc,getDoc,serverTimestamp,collection,addDoc,getDocs,query,where,onSnapshot,deleteDoc};
