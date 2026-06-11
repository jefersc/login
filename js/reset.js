// ── IMPORTACIONES ──────────────────────────────────────────
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  confirmPasswordReset, // función para confirmar el cambio de contraseña
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { mostrarSpinner, ocultarSpinner } from "./spinner.js";

// ── CONFIGURACIÓN ───────────────────────────────────────────
// Las credenciales se leen del archivo .env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID,
};

// Solo inicializa Firebase si no hay una app ya activa
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

// ── CAMBIAR CONTRASEÑA ──────────────────────────────────────
function cambiarPassword() {
  const newPassword = document.getElementById("newPassword").value;
  const mensaje = document.getElementById("mensaje");

  // Obtenemos el código de reset que viene en la URL del correo
  const urlParams = new URLSearchParams(window.location.search);
  const oobCode = urlParams.get("oobCode");

  // Activamos el spinner
  mostrarSpinner("btnReset", "textoReset", "spinnerReset");

  confirmPasswordReset(auth, oobCode, newPassword)
    .then(() => {
      // Contraseña cambiada exitosamente
      document.getElementById("btnReset").remove();
      mensaje.style.color = "green";
      mensaje.innerHTML = `¡Contraseña actualizada!<br>
        <button onclick="window.location.href='index.html'">Iniciar sesión</button>`;
    })
    .catch((error) => {
      ocultarSpinner("btnReset", "textoReset", "spinnerReset");
      if (error.code === "auth/weak-password") {
        mensaje.textContent = "La contraseña debe tener al menos 6 caracteres.";
      } else if (error.code === "auth/invalid-action-code") {
        mensaje.textContent = "El enlace expiró o ya fue usado. Solicita uno nuevo.";
      } else {
        mensaje.textContent = "Ocurrió un error. Intenta de nuevo.";
      }
    });
}

// ── EXPONER FUNCIONES AL HTML ───────────────────────────────
window.cambiarPassword = cambiarPassword;