// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// This is your actual Firebase configuration, derived from the snippet you provided.
// It must be a clean JavaScript object.
const firebaseConfig = {
  apiKey: "AIzaSyBYYRSAieaPxBl-0gNn-64ksQbzkhLm888",
  authDomain: "go-vroom.firebaseapp.com",
  projectId: "go-vroom",
  storageBucket: "go-vroom.firebasestorage.app",
  messagingSenderId: "390127693995",
  appId: "1:390127693995:web:948c3b69747d159b4007ee",
  measurementId: "G-V9CLRW5M2X" // Measurement ID is harmless here
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); // Firestore is the database service
export default app;
