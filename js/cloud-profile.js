// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDCOtNveH9gx600h43eh_qqCulXdp_5-v0",
  authDomain: "hikari-play-be5ae.firebaseapp.com",
  projectId: "hikari-play-be5ae",
  storageBucket: "hikari-play-be5ae.firebasestorage.app",
  messagingSenderId: "1052149721229",
  appId: "1:1052149721229:web:c7a4aa49067df1048b1ac4",
  measurementId: "G-WTQFWYD288"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);