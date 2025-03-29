// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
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
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);