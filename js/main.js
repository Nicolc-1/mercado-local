// Módulo principal: carga de productos, carrito, tema oscuro y notificaciones toast

const CLAVE_CARRITO = "mercado_carrito_mxn";
const CLAVE_PRODUCTOS = "mercado_productos_v1";
const CLAVE_TEMA = "mercado_tema";

// Formatea un número como precio en pesos mexicanos (ej. $95.00 MXN)
export function formatearPrecio(valor) {
  return "$" + Number(valor).toFixed(2) + " MXN";
}

// Carga los productos desde localStorage o desde data/productos.json la primera vez
export async function obtenerProductos() {
  const guardados = localStorage.getItem(CLAVE_PRODUCTOS);
  if (guardados) {
    return JSON.parse(guardados);
  }

  const respuesta = await fetch("data/productos.json");
  if (!respuesta.ok) {
    throw new Error("No se pudo cargar data/productos.json");
  }
  const lista = await respuesta.json();
  localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(lista));
  return lista;
}

// Guarda la lista actualizada de productos (usado por el panel de administrador)
export function guardarProductos(lista) {
  localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(lista));
}

// Restaura los productos originales desde data/productos.json
export async function restaurarProductosOriginales() {
  localStorage.removeItem(CLAVE_PRODUCTOS);
  return await obtenerProductos();
}

// --- Funciones del Carrito (localStorage) ---

export function obtenerCarrito() {
  const datos = localStorage.getItem(CLAVE_CARRITO);
  if (!datos) {
    return [];
  }
  return JSON.parse(datos);
}

export function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContadorCarrito();
}

export function agregarAlCarrito(producto, cantidad = 1) {
  const carrito = obtenerCarrito();
  const cant = Math.max(1, parseInt(cantidad, 10) || 1);

  // Buscamos si el producto ya está en el carrito
  const existente = carrito.find((item) => item.id === producto.id);

  if (existente) {
    existente.cantidad += cant;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      imagen: producto.imagen,
      cantidad: cant,
    });
  }

  guardarCarrito(carrito);
  mostrarToast(`"${producto.nombre}" agregado al carrito`);
}

export function actualizarContadorCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (!contador) return;

  const carrito = obtenerCarrito();
  let total = 0;
  carrito.forEach((item) => {
    total += item.cantidad;
  });

  contador.textContent = total;
}

// --- Notificaciones Toast ---

export function mostrarToast(mensaje, tipo = "exito") {
  let contenedor = document.getElementById("toast-contenedor");
  if (!contenedor) {
    contenedor = document.createElement("div");
    contenedor.id = "toast-contenedor";
    contenedor.className = "toast-contenedor";
    document.body.appendChild(contenedor);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${tipo}`;
  toast.textContent = mensaje;
  contenedor.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// --- Tarjeta HTML reutilizable para Inicio y Catálogo ---

export function crearTarjetaProducto(producto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";

  tarjeta.innerHTML = `
    <a class="tarjeta-img" href="producto.html?id=${producto.id}">
      <img src="${producto.imagen}" alt="${producto.nombre}" />
    </a>
    <div class="tarjeta-cuerpo">
      <span class="tarjeta-categoria">${producto.categoria}</span>
      <h3 class="tarjeta-titulo">
        <a href="producto.html?id=${producto.id}">${producto.nombre}</a>
      </h3>
      <p class="tarjeta-desc">${producto.descripcion}</p>
      <div class="tarjeta-pie">
        <span class="precio-num">${formatearPrecio(producto.precio)}</span>
        <div class="tarjeta-acciones">
          <a class="btn btn-secundario" href="producto.html?id=${producto.id}">Ver</a>
          <button type="button" class="btn btn-principal btn-agregar">Agregar</button>
        </div>
      </div>
    </div>
  `;

  const botonAgregar = tarjeta.querySelector(".btn-agregar");
  botonAgregar.addEventListener("click", () => {
    agregarAlCarrito(producto, 1);
  });

  return tarjeta;
}

// --- Modo Oscuro (localStorage) ---

function aplicarTema(tema) {
  const botonTema = document.getElementById("btn-tema");

  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (botonTema) botonTema.textContent = "Modo claro";
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (botonTema) botonTema.textContent = "Modo oscuro";
  }

  localStorage.setItem(CLAVE_TEMA, tema);
}

function iniciarBarraNavegacion() {
  const temaGuardado = localStorage.getItem(CLAVE_TEMA) || "light";
  aplicarTema(temaGuardado);

  const botonTema = document.getElementById("btn-tema");
  if (botonTema) {
    botonTema.addEventListener("click", () => {
      const esOscuro = document.documentElement.getAttribute("data-theme") === "dark";
      aplicarTema(esOscuro ? "light" : "dark");
    });
  }

  const botonMenu = document.getElementById("btn-menu");
  const enlaces = document.getElementById("nav-enlaces");
  if (botonMenu && enlaces) {
    botonMenu.addEventListener("click", () => {
      enlaces.classList.toggle("abierto");
    });
  }

  actualizarContadorCarrito();
}

document.addEventListener("DOMContentLoaded", iniciarBarraNavegacion);
