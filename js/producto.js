// Lógica del detalle de producto (producto.html)
import { obtenerProductos, agregarAlCarrito, formatearPrecio } from "./main.js";

async function cargarDetalleProducto() {
  const contenedor = document.getElementById("detalle-producto");
  const rutaNombre = document.getElementById("ruta-producto");
  if (!contenedor) return;

  // Leemos el parámetro ?id= de la URL
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  // Si no hay un ID válido, redirigimos a la página 404
  if (!id) {
    window.location.replace("404.html");
    return;
  }

  try {
    const productos = await obtenerProductos();
    const producto = productos.find((p) => p.id === id);

    // Si el producto no existe en el JSON, redirigimos a 404.html
    if (!producto) {
      window.location.replace("404.html");
      return;
    }

    document.title = `${producto.nombre} — Mercado Fresco`;
    if (rutaNombre) {
      rutaNombre.textContent = producto.nombre;
    }

    contenedor.innerHTML = `
      <div class="detalle-img">
        <img src="${producto.imagen}" alt="${producto.nombre}" />
      </div>

      <div class="detalle-info">
        <span class="tarjeta-categoria">${producto.categoria}</span>
        <h1>${producto.nombre}</h1>
        <p class="precio-num detalle-precio">${formatearPrecio(producto.precio)}</p>
        <p>${producto.descripcion}</p>

        <div class="detalle-compra">
          <div class="selector-cantidad">
            <button type="button" id="btn-menos">-</button>
            <input type="number" id="input-cantidad" value="1" min="1" max="99" />
            <button type="button" id="btn-mas">+</button>
          </div>
          <button type="button" class="btn btn-principal" id="btn-agregar-detalle">
            Agregar al carrito
          </button>
        </div>

        <a class="enlace-ver-todo" href="catalogo.html">← Volver al catálogo</a>
      </div>
    `;

    const inputCantidad = document.getElementById("input-cantidad");
    const btnMenos = document.getElementById("btn-menos");
    const btnMas = document.getElementById("btn-mas");
    const btnAgregar = document.getElementById("btn-agregar-detalle");

    btnMenos.addEventListener("click", () => {
      const actual = Number(inputCantidad.value) || 1;
      if (actual > 1) inputCantidad.value = actual - 1;
    });

    btnMas.addEventListener("click", () => {
      const actual = Number(inputCantidad.value) || 1;
      if (actual < 99) inputCantidad.value = actual + 1;
    });

    btnAgregar.addEventListener("click", () => {
      const cantidad = Math.max(1, Number(inputCantidad.value) || 1);
      agregarAlCarrito(producto, cantidad);
    });
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = `
      <div class="caja-estado" style="grid-column: 1 / -1;">
        <h3>Error al cargar el producto</h3>
        <p>Verifica que estás ejecutando el sitio en un servidor local.</p>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", cargarDetalleProducto);
