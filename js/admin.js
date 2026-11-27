// Lógica de inicio de sesión y panel de administrador (admin.html)
import {
  obtenerProductos,
  guardarProductos,
  restaurarProductosOriginales,
  formatearPrecio,
  mostrarToast,
} from "./main.js";

// Credenciales de prueba para el administrador
const ADMIN_USUARIO = "admin";
const ADMIN_PASS = "1234";
const CLAVE_SESION = "mercado_admin_sesion";

let listaProductos = [];

// Elementos del login
const loginCaja = document.getElementById("admin-login-caja");
const adminPanel = document.getElementById("admin-panel");
const formLogin = document.getElementById("form-login-admin");
const inputUsuario = document.getElementById("login-usuario");
const inputPassword = document.getElementById("login-password");
const textoLoginError = document.getElementById("login-error");
const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");

// Elementos del CRUD de productos
const form = document.getElementById("form-admin-producto");
const tituloForm = document.getElementById("titulo-form-admin");
const inputId = document.getElementById("producto-id");
const inputNombre = document.getElementById("admin-nombre");
const selectCategoria = document.getElementById("admin-categoria");
const inputPrecio = document.getElementById("admin-precio");
const selectImagen = document.getElementById("admin-imagen");
const inputDescripcion = document.getElementById("admin-descripcion");
const checkDestacado = document.getElementById("admin-destacado");
const btnGuardar = document.getElementById("btn-guardar-admin");
const btnCancelar = document.getElementById("btn-cancelar-admin");
const btnRestaurar = document.getElementById("btn-restaurar-admin");
const contenedorLista = document.getElementById("lista-admin-productos");
const totalSpan = document.getElementById("admin-total");

// --- Inicio y Cierre de Sesión ---

async function verificarSesion() {
  const sesionActiva = localStorage.getItem(CLAVE_SESION) === "activa";

  if (sesionActiva) {
    loginCaja.style.display = "none";
    adminPanel.style.display = "block";
    await cargarYMostrarAdmin();
  } else {
    loginCaja.style.display = "block";
    adminPanel.style.display = "none";
  }
}

formLogin.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  textoLoginError.textContent = "";

  const usuario = inputUsuario.value.trim();
  const password = inputPassword.value.trim();

  if (!usuario || !password) {
    textoLoginError.textContent = "Completa tu usuario y contraseña.";
    return;
  }

  if (usuario === ADMIN_USUARIO && password === ADMIN_PASS) {
    localStorage.setItem(CLAVE_SESION, "activa");
    formLogin.reset();
    mostrarToast("Bienvenido al panel de administrador");
    await verificarSesion();
  } else {
    textoLoginError.textContent = "Usuario o contraseña incorrectos.";
    mostrarToast("Credenciales incorrectas", "error");
  }
});

btnCerrarSesion.addEventListener("click", () => {
  localStorage.removeItem(CLAVE_SESION);
  limpiarFormulario();
  mostrarToast("Sesión cerrada");
  verificarSesion();
});

// --- Gestión de Productos (Agregar, Editar, Eliminar) ---

function limpiarFormulario() {
  form.reset();
  inputId.value = "";
  tituloForm.textContent = "Agregar producto";
  btnGuardar.textContent = "Guardar producto";
  btnCancelar.style.display = "none";
}

function cargarProductoEnFormulario(producto) {
  inputId.value = producto.id;
  inputNombre.value = producto.nombre;
  selectCategoria.value = producto.categoria;
  inputPrecio.value = producto.precio;
  selectImagen.value = producto.imagen;
  inputDescripcion.value = producto.descripcion;
  checkDestacado.checked = producto.destacado === true;

  tituloForm.textContent = "Editar producto";
  btnGuardar.textContent = "Actualizar producto";
  btnCancelar.style.display = "inline-block";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarListaAdmin() {
  totalSpan.textContent = listaProductos.length;
  contenedorLista.innerHTML = "";

  if (listaProductos.length === 0) {
    contenedorLista.innerHTML = `
      <div class="caja-estado">
        <h3>No hay productos en el catálogo</h3>
        <p>Usa el formulario para agregar un producto nuevo o restaura los originales.</p>
      </div>
    `;
    return;
  }

  listaProductos.forEach((producto) => {
    const fila = document.createElement("article");
    fila.className = "admin-item";

    const etiquetaDestacado = producto.destacado ? " · Destacado" : "";

    fila.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" />
      <div class="admin-item-info">
        <strong>${producto.nombre}</strong>
        <span class="admin-item-meta">${producto.categoria}${etiquetaDestacado}</span>
        <span class="precio-num">${formatearPrecio(producto.precio)}</span>
      </div>
      <div class="admin-acciones">
        <button type="button" class="btn btn-secundario btn-editar">Editar</button>
        <button type="button" class="btn btn-peligro btn-eliminar-prod">Eliminar</button>
      </div>
    `;

    fila.querySelector(".btn-editar").addEventListener("click", () => {
      cargarProductoEnFormulario(producto);
    });

    fila.querySelector(".btn-eliminar-prod").addEventListener("click", () => {
      listaProductos = listaProductos.filter((p) => p.id !== producto.id);
      guardarProductos(listaProductos);
      mostrarToast(`"${producto.nombre}" eliminado del catálogo`);

      if (Number(inputId.value) === producto.id) {
        limpiarFormulario();
      }
      mostrarListaAdmin();
    });

    contenedorLista.appendChild(fila);
  });
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = inputNombre.value.trim();
  const categoria = selectCategoria.value;
  const precio = Number(inputPrecio.value);
  const imagen = selectImagen.value;
  const descripcion = inputDescripcion.value.trim();
  const destacado = checkDestacado.checked;

  if (!nombre || precio <= 0 || descripcion.length < 5) {
    mostrarToast("Completa correctamente todos los campos del producto.", "error");
    return;
  }

  const idEditando = Number(inputId.value);

  if (idEditando) {
    const indice = listaProductos.findIndex((p) => p.id === idEditando);
    if (indice !== -1) {
      listaProductos[indice] = {
        id: idEditando,
        nombre,
        categoria,
        precio,
        imagen,
        destacado,
        descripcion,
      };
      guardarProductos(listaProductos);
      mostrarToast(`"${nombre}" actualizado correctamente`);
    }
  } else {
    let maxId = 0;
    listaProductos.forEach((p) => {
      if (p.id > maxId) maxId = p.id;
    });

    const nuevoProducto = {
      id: maxId + 1,
      nombre,
      categoria,
      precio,
      imagen,
      destacado,
      descripcion,
    };

    listaProductos.push(nuevoProducto);
    guardarProductos(listaProductos);
    mostrarToast(`"${nombre}" agregado al catálogo`);
  }

  limpiarFormulario();
  mostrarListaAdmin();
});

btnCancelar.addEventListener("click", limpiarFormulario);

btnRestaurar.addEventListener("click", async () => {
  try {
    listaProductos = await restaurarProductosOriginales();
    limpiarFormulario();
    mostrarListaAdmin();
    mostrarToast("Catálogo original restaurado");
  } catch (error) {
    console.error(error);
    mostrarToast("No se pudo restaurar el catálogo original.", "error");
  }
});

async function cargarYMostrarAdmin() {
  try {
    listaProductos = await obtenerProductos();
    mostrarListaAdmin();
  } catch (error) {
    console.error(error);
    mostrarToast("Error al cargar los productos.", "error");
  }
}

document.addEventListener("DOMContentLoaded", verificarSesion);
