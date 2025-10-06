// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1S1AmBnWUxtK1yWvMCtJN40meMfN_32g",
  authDomain: "share-app-71f86.firebaseapp.com",
  databaseURL: "https://share-app-71f86-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "share-app-71f86",
  storageBucket: "share-app-71f86.firebasestorage.app",
  messagingSenderId: "599666604801",
  appId: "1:599666604801:web:91f14e358d6b86f0b13900"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app)
