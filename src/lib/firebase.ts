// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB4jwR11qjxNPRuSIPSY3scGYdXKrPcR1g",
  authDomain: "testauth-599c4.firebaseapp.com",
  projectId: "testauth-599c4",
  storageBucket: "testauth-599c4.firebasestorage.app",
  messagingSenderId: "946105441831",
  appId: "1:946105441831:web:18b50785d5bf1b7899b802"
};

// Inicializa la app de Firebase
const app = initializeApp(firebaseConfig);

// Exporta la instancia de auth
export const auth = getAuth(app);
