// Validación del formulario de contacto (contacto.html)
import { mostrarToast } from "./main.js";

function mostrarError(idCampo, mensaje) {
  const campo = document.getElementById(idCampo);
  const textoError = document.getElementById(`error-${idCampo}`);

  if (mensaje) {
    campo.classList.add("input-error");
    textoError.textContent = mensaje;
    return false;
  } else {
    campo.classList.remove("input-error");
    textoError.textContent = "";
    return true;
  }
}

function iniciarFormulario() {
  const form = document.getElementById("form-contacto");
  const estado = document.getElementById("estado-contacto");
  if (!form) return;

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    estado.innerHTML = "";

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // Expresión regular básica para verificar formato de correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nombreValido = mostrarError(
      "nombre",
      nombre.length < 2 ? "Escribe tu nombre (mínimo 2 caracteres)." : ""
    );

    const correoValido = mostrarError(
      "correo",
      !regexCorreo.test(correo) ? "Ingresa un correo válido (ejemplo@correo.com)." : ""
    );

    const asuntoValido = mostrarError(
      "asunto",
      asunto.length < 4 ? "El asunto debe tener al menos 4 caracteres." : ""
    );

    const mensajeValido = mostrarError(
      "mensaje",
      mensaje.length < 15 ? "El mensaje debe tener al menos 15 caracteres." : ""
    );

    if (!nombreValido || !correoValido || !asuntoValido || !mensajeValido) {
      mostrarToast("Por favor corrige los errores del formulario.", "error");
      return;
    }

    estado.innerHTML = `
      <div class="mensaje-exito">
        ¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.
      </div>
    `;

    form.reset();
    mostrarToast("Mensaje enviado correctamente");
  });
}

document.addEventListener("DOMContentLoaded", iniciarFormulario);
