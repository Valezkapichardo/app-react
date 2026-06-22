/*"use client";
import { AuthTaskBoard } from "@/components/auth-task-board";
//import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import styles from "./page.module.css";

//const auth = getAuth(); // Inicializa Firebase Authentication

export default function Home() {
  return (
    <main className={styles.page}>
      <AuthTaskBoard />
    </main>
  );
}*/
// src/app/page.tsx
"use client";
import { AuthTaskBoard } from "@/components/auth-task-board";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <AuthTaskBoard />
    </main>
  );
}

/*export function LoginButton() {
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
    <div className={styles.container}>
      <button onClick={loginWithGoogle}>Acceder con Google</button>
    </div>
  );
}*/

// components/LoginButton.tsx

/*export function LoginButton() {
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Usuario autenticado:", user.displayName, user.email);
    } catch (error) {
      console.error("Error al iniciar sesión con Google:", error);
    }
  };

  return (
    <button onClick={loginWithGoogle}>
      Acceder con Google
    </button>
  );
}*/
