import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDEXsaocYn-9qGzcmiHXZhUuRtNxZ7X68o",
  authDomain: "chatapp-48410.firebaseapp.com",
  projectId: "chatapp-48410",
  storageBucket: "chatapp-48410.firebasestorage.app",
  messagingSenderId: "878425922059",
  appId: "1:878425922059:web:869c23933f9e161efc850e",
  measurementId: "G-VK6M0SK561"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
