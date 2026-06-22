"use client";

import styles from "@/app/page.module.css";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { TaskDemo } from "@/components/task-demo";

export function AuthTaskBoard() {
  const auth = useFirebaseAuth();

  if (auth.isBootstrapping) {
    return (
      <section className={styles.board}>
        <div className={styles.panel}>
          <p className={styles.eyebrow}>Firebase Auth</p>
          <h1 className={styles.title}>Cargando sesion...</h1>
          <p className={styles.description}>
            Estamos verificando si ya existe una sesion activa en este navegador.
          </p>
        </div>
      </section>
    );
  }

  if (!auth.isAuthenticated) {
    return (
      <section className={styles.board}>
        <div className={styles.panel}>
          <p className={styles.eyebrow}>Firebase Auth</p>
          <h1 className={styles.title}>{auth.title}</h1>
          <p className={styles.description}>{auth.helperText}</p>

          <div className={styles.oauthSection}>
            <div className={styles.divider}>
             {/*} <span>o</span>*/}
             </div>

            <button
              type="button"
              className={styles.googleButton}
              onClick={auth.onGoogleLogin}
              disabled={auth.isSubmitting}
            >
              <span className={styles.googleIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img">
                  <path
                    fill="#4285F4"
                    d="M21.805 10.023H12v3.955h5.19c-.225 1.2-.91 2.22-1.94 2.9l3.14 2.44c1.83-1.69 2.89-4.18 2.89-7.14 0-.68-.06-1.33-.2-1.96z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 22c2.7 0 4.96-.89 6.61-2.42l-3.14-2.44c-.87.58-1.99.93-3.47.93-2.66 0-4.92-1.8-5.73-4.22H2.98v2.65C4.66 19.52 7.98 22 12 22z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M6.27 13.8A5.98 5.98 0 0 1 6.27 10.2V7.55H2.98A9.97 9.97 0 0 0 2 12c0 1.61.39 3.14 1.08 4.45l3.19-2.65z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 6.06c1.5 0 2.84.52 3.9 1.54l2.92-2.92C16.95 2.99 14.7 2 12 2 7.98 2 4.66 4.48 2.98 7.55l3.29 2.65C7.08 7.86 9.34 6.06 12 6.06z"
                  />
                </svg>
              </span>
              <span>{auth.buttonLabel}</span>
            </button>
          </div>

          <form className={styles.form} onSubmit={auth.onSubmit}>
            <label className={styles.label} htmlFor="email">
              Correo
            </label>
            <input
              id="email"
              className={styles.input}
              type="email"
              value={auth.email}
              onChange={auth.onEmailChange}
              placeholder="correo@ejemplo.com"
            />

            <label className={styles.label} htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              className={styles.input}
              type="password"
              value={auth.password}
              onChange={auth.onPasswordChange}
              placeholder="Minimo 6 caracteres"
            />

            {auth.errorMessage ? (
              <p className={styles.errorMessage}>{auth.errorMessage}</p>
            ) : null}

            <div className={styles.authActions}>
              <button
                className={styles.primaryButton}
                type="submit"
                disabled={auth.isSubmitting}
              >
                {auth.isSubmitting ? "Procesando..." : auth.submitLabel}
              </button>

              <button
                type="button"
                className={styles.ghostButton}
                onClick={
                  auth.mode === "login"
                    ? auth.setRegisterMode
                    : auth.setLoginMode
                }
              >
                {auth.toggleLabel}
              </button>
            </div>
          </form>
        </div>

        <div className={styles.panel}>
          <div className={styles.listHeader}>
            <h2>Que queda listo</h2>
            <span>Email y contrasena</span>
          </div>

          <ul className={styles.taskList}>
            <li className={styles.taskItem}>
              <div className={styles.taskBody}>
                <p className={styles.taskText}>
                  El hook se encarga del registro, login, logout y del listener
                  de sesion.
                </p>
                <span className={styles.taskMeta}>
                  Todo el flujo de auth vive fuera de los componentes.
                </span>
              </div>
            </li>
            <li className={styles.taskItem}>
              <div className={styles.taskBody}>
                <p className={styles.taskText}>
                  Firebase se inicializa una sola vez y usa variables
                  `NEXT_PUBLIC_...`.
                </p>
                <span className={styles.taskMeta}>
                  Solo falta conectar las credenciales reales del proyecto.
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.authenticatedLayout}>
      <div className={styles.board}>
        <div className={styles.panel}>
          <div className={styles.authHeader}>
            <div>
              <p className={styles.eyebrow}>Sesion activa</p>
              <h1 className={styles.title}>Hola, {auth.currentUser?.email}</h1>
              <p className={styles.description}>
                Tu acceso ya esta gestionado por Firebase Authentication.
              </p>
            </div>

            <button
              type="button"
              className={styles.ghostButton}
              onClick={auth.onLogout}
              disabled={auth.isSubmitting}
            >
              Cerrar sesion
            </button>
          </div>
        </div>
      </div>

      <TaskDemo />
    </section>
  );
}
