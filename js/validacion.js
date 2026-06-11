// ── VALIDACIÓN DE EMAIL EN TIEMPO REAL ─────────────────────

// Expresión regular que verifica el formato del email
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarEmail(inputId, mensajeId) {
  const input = document.getElementById(inputId);
  const mensaje = document.getElementById(mensajeId);

  // Escucha cada vez que el usuario escribe
  input.addEventListener("input", () => {
    const valor = input.value;

    if (valor === "") {
      // Campo vacío, no mostramos nada
      mensaje.textContent = "";
      input.style.borderColor = "";
    } else if (!regexEmail.test(valor)) {
      // Formato incorrecto
      mensaje.style.color = "red";
      mensaje.textContent = "El formato del correo no es válido.";
      input.style.borderColor = "red";
    } else {
      // Formato correcto
      mensaje.style.color = "green";
      mensaje.textContent = "✓ Correo válido";
      input.style.borderColor = "green";
    }
  });
}