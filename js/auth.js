// ── IMPORTACIONES ──────────────────────────────────────────
import {
  initializeApp,
  getApps,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail, // ← nueva función para recuperar contraseña
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Importamos las funciones del spinner y validacion
import { mostrarSpinner, ocultarSpinner } from "./spinner.js";
import { validarEmail } from "./validacion.js";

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
const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

// ── LOGIN ───────────────────────────────────────────────────
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const mensaje = document.getElementById("mensaje");

  // Activamos el spinner
  mostrarSpinner("btnLogin", "textoLogin", "spinnerLogin");

  const checkboxRecordarme = document.getElementById("recordarme");
  const recordarme = checkboxRecordarme ? checkboxRecordarme.checked : false;
  const persistencia = recordarme
    ? browserLocalPersistence
    : browserSessionPersistence;

  setPersistence(auth, persistencia)
    .then(() => {
      return signInWithEmailAndPassword(auth, email, password);
    })
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(() => {
      // Restauramos el botón y mostramos error
      ocultarSpinner("btnLogin", "textoLogin", "spinnerLogin");
      mensaje.textContent = "Correo o contraseña incorrectos.";
    });
}

// ── REGISTRO ────────────────────────────────────────────────
function registrar() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const mensaje = document.getElementById("mensaje");

  // Activamos el spinner
  mostrarSpinner("btnRegistrar", "textoRegistrar", "spinnerRegistrar");

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      signOut(auth);
      document.getElementById("btnRegistrar").remove();
      document.getElementById("linkLogin").style.display = "none";
      mensaje.style.color = "green";
      mensaje.innerHTML = `¡Cuenta creada exitosamente!<br>
    <button onclick="window.location.href='index.html'">Iniciar sesión</button>`;
    })
    .catch((error) => {
      // Restauramos el botón y mostramos error
      ocultarSpinner("btnRegistrar", "textoRegistrar", "spinnerRegistrar");
      if (error.code === "auth/email-already-in-use") {
        mensaje.textContent = "Ese correo ya está registrado.";
      } else if (error.code === "auth/weak-password") {
        mensaje.textContent = "La contraseña debe tener al menos 6 caracteres.";
      } else {
        mensaje.textContent = "Ocurrió un error. Intenta de nuevo.";
      }
    });
}

// ── RECUPERAR CONTRASEÑA ────────────────────────────────────
function recuperarPassword() {
  const email = document.getElementById("emailRecovery").value;
  const mensaje = document.getElementById("mensaje");

  // Activamos el spinner
  mostrarSpinner("btnRecovery", "textoRecovery", "spinnerRecovery");

  sendPasswordResetEmail(auth, email)
    .then(() => {
      // Ocultamos el spinner y mostramos éxito
      document.getElementById("btnRecovery").remove();
      mensaje.style.color = "green";
      mensaje.textContent = "¡Correo enviado! Revisa tu bandeja de entrada.";
    })
    .catch((error) => {
      // Restauramos el botón y mostramos error
      ocultarSpinner("btnRecovery", "textoRecovery", "spinnerRecovery");
      if (error.code === "auth/user-not-found") {
        mensaje.textContent = "No existe una cuenta con ese correo.";
      } else if (error.code === "auth/invalid-email") {
        mensaje.textContent = "El formato del correo no es válido.";
      } else {
        mensaje.textContent = "Ocurrió un error. Intenta de nuevo.";
      }
    });
}

// ── CERRAR SESIÓN ───────────────────────────────────────────
function cerrarSesion() {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
}

// ── MOSTRAR/OCULTAR CONTRASEÑA ──────────────────────────────
function togglePassword() {
  const input = document.getElementById("password");
  if (input) {
    input.type = input.type === "password" ? "text" : "password";
  }
}

// ── VIGILANTE DE SESIÓN ─────────────────────────────────────
onAuthStateChanged(auth, (user) => {
  const enDashboard = window.location.pathname.includes("dashboard");
  const enLogin = window.location.pathname.includes("index");

  // Si está en el dashboard sin sesión, lo manda al login
  if (enDashboard && !user) {
    window.location.href = "index.html";
  }

  // Si está en el dashboard con sesión, muestra su email
  if (enDashboard && user) {
    const emailUsuario = document.getElementById("emailUsuario");
    if (emailUsuario) emailUsuario.textContent = user.email;
  }

  // Si está en el login con sesión activa, lo manda al dashboard
  if (enLogin && user) {
    window.location.href = "dashboard.html";
  }
});

// ── INICIAR VALIDACIONES ────────────────────────────────────
// Solo valida si el campo email existe en la página actual
const inputEmail = document.getElementById("email");
if (inputEmail) {
  validarEmail("email", "mensajeEmail");
}

// ── EXPONER FUNCIONES AL HTML ───────────────────────────────
window.login = login;
window.cerrarSesion = cerrarSesion;
window.registrar = registrar;
window.recuperarPassword = recuperarPassword;
window.togglePassword = togglePassword;
