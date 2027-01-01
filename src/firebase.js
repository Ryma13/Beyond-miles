import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBHl2G7BZ7hcGA1kiQ8ZkHRQkBdG13Q_14",
  authDomain: "project-react-48651.firebaseapp.com",
  projectId: "project-react-48651",
  storageBucket: "project-react-48651.firebasestorage.app",
  messagingSenderId: "416950981722",
  appId: "1:416950981722:web:5b2629a014ef62fd113463",
  measurementId: "G-NPMC1SPBXD",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
