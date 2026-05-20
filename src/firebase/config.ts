import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDarBTIf_4tU2j7f0-yy84JkRC-_HiojHM",
  authDomain: "shoplist-58dc4.firebaseapp.com",
  projectId: "shoplist-58dc4",
  storageBucket: "shoplist-58dc4.firebasestorage.app",
  messagingSenderId: "743580287256",
  appId: "1:743580287256:web:01902084ae9d133a605e6d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);