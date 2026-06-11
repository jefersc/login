// ── SPINNER ─────────────────────────────────────────────────

// Activa el spinner y desactiva el botón
export function mostrarSpinner(btnId, textoId, spinnerId) {
  document.getElementById(btnId).disabled = true;
  document.getElementById(textoId).style.display = "none";
  document.getElementById(spinnerId).style.display = "block";
}

// Desactiva el spinner y reactiva el botón
export function ocultarSpinner(btnId, textoId, spinnerId) {
  document.getElementById(btnId).disabled = false;
  document.getElementById(textoId).style.display = "inline";
  document.getElementById(spinnerId).style.display = "none";
}