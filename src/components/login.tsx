"use client";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginButton() {
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      console.log("Usuario:", result.user.displayName, result.user.email);
    } catch (error) {
      console.error("Error en login:", error);
    }
  };

  return (
    <button onClick={loginWithGoogle}>
      Acceder con Google
    </button>
  );
}
