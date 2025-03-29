// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDDA6tbeOGod9gh1kw1WfO2EelGU1on1uM",
  authDomain: "prepwise-d9695.firebaseapp.com",
  projectId: "prepwise-d9695",
  storageBucket: "prepwise-d9695.firebasestorage.app",
  messagingSenderId: "543213221288",
  appId: "1:543213221288:web:a174566a835db36a1ad99d",
  measurementId: "G-X75P36NNS9"
};

// Initialize Firebase
const app = !getApps.length? initializeApp(firebaseConfig) : getApp(); // Check if there are any initialized apps, if not initialize a new one
// const analytics = getAnalytics(app);

export const auth = getAuth(app); // Initialize Firebase Authentication and get a reference to the service
export const db = getFirestore(app); // Initialize Cloud Firestore and get a reference to the service
// Now you can use `auth` and `db` in your application to interact with Firebase Authentication and Firestore respectively