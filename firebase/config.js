// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { initializeAuth, getReactNativePersistence  } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAAOyRhruQlB6pcXleC2hOck2TX1KBSCRE",
  authDomain: "wander-list-3a3dc.firebaseapp.com",
  projectId: "wander-list-3a3dc",
  storageBucket: "wander-list-3a3dc.firebasestorage.app",
  messagingSenderId: "297454853180",
  appId: "1:297454853180:web:0f2ecf739ec3ec8105b739",
  measurementId: "G-6LRMZYJN4N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { auth, db, analytics }; // Export both auth and db