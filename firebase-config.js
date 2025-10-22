// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";

// TODO: Add your own Firebase configuration from your project settings
// ATENÇÃO: Substitua o objeto abaixo pelas credenciais do seu projeto Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyCoJig19nkvdvuICXiymqXl8DgC26DDVhU",
  authDomain: "teknoluvas-5bdd9.firebaseapp.com",
  projectId: "teknoluvas-5bdd9",
  storageBucket: "teknoluvas-5bdd9.firebasestorage.app",
  messagingSenderId: "900325998949",
  appId: "1:900325998949:web:6c8b64fb1e02a03859e18c",
  measurementId: "G-HL57PVQN6T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

// Export the initialized services and the config for checking
export { db, storage, firebaseConfig };