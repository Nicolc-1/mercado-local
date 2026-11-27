// Lógica de la página del carrito (carrito.html)
import {
  obtenerCarrito,
  guardarCarrito,
  formatearPrecio,
  mostrarToast,
} from "./main.js";

const COSTO_ENVIO = 60;
const ENVIO_GRATIS_DESDE = 500;

function mostrarCarrito() {
  const contenedor = document.getElementById("zona-carrito");
  if (!contenedor) return;

  const carrito = obtenerCarrito();

  // Si no hay productos guardados
  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="caja-estado">
        <h2>Tu carrito está vacío</h2>
        <p>Agrega alimentos y productos frescos desde el catálogo para verlos aquí.</p>
        <a class="btn btn-principal" href="catalogo.html">Ir al catálogo</a>
      </div>
    `;
    return;
  }

  // Calculamos el subtotal sumando precio * cantidad de cada producto
  let subtotal = 0;
  carrito.forEach((item) => {
    subtotal += item.precio * item.cantidad;
  });

  const envio = subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
  const total = subtotal + envio;

  let listaHTML = "";
  carrito.forEach((item, indice) => {
    const subtotalItem = item.precio * item.cantidad;
    listaHTML += `
      <article class="carrito-item">
        <img src="${item.imagen}" alt="${item.nombre}" />
        <div>
          <span class="tarjeta-categoria">${item.categoria}</span>
          <h3><a href="producto.html?id=${item.id}">${item.nombre}</a></h3>
          <p class="precio-num">${formatearPrecio(item.precio)} c/u</p>
        </div>
        <div class="carrito-controles">
          <span class="precio-num">${formatearPrecio(subtotalItem)}</span>
          <div class="carrito-botones">
            <div class="selector-cantidad">
              <button type="button" class="btn-restar" data-indice="${indice}">-</button>
              <input type="number" value="${item.cantidad}" readonly />
              <button type="button" class="btn-sumar" data-indice="${indice}">+</button>
            </div>
            <button type="button" class="btn btn-peligro btn-eliminar" data-indice="${indice}">
              Eliminar
            </button>
          </div>
        </div>
      </article>
    `;
  });

  contenedor.innerHTML = `
    <div class="carrito-grid">
      <div class="carrito-lista">${listaHTML}</div>

      <aside class="resumen-caja">
        <h2>Resumen de compra</h2>
        <div class="resumen-linea">
          <span>Subtotal</span>
          <span class="precio-num">${formatearPrecio(subtotal)}</span>
        </div>
        <div class="resumen-linea">
          <span>Envío (gratis desde $500 MXN)</span>
          <span class="precio-num">${envio === 0 ? "Gratis" : formatearPrecio(envio)}</span>
        </div>
        <div class="resumen-linea resumen-total">
          <span>Total</span>
          <span class="precio-num">${formatearPrecio(total)}</span>
        </div>
        <button type="button" class="btn btn-principal" id="btn-finalizar">
          Finalizar compra
        </button>
        <button type="button" class="btn btn-peligro" id="btn-vaciar">
          Vaciar carrito
        </button>
      </aside>
    </div>
  `;

  // Botones para disminuir cantidad
  contenedor.querySelectorAll(".btn-restar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const indice = Number(btn.dataset.indice);
      if (carrito[indice].cantidad > 1) {
        carrito[indice].cantidad -= 1;
      } else {
        carrito.splice(indice, 1);
      }
      guardarCarrito(carrito);
      mostrarCarrito();
    });
  });

  // Botones para aumentar cantidad
  contenedor.querySelectorAll(".btn-sumar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const indice = Number(btn.dataset.indice);
      carrito[indice].cantidad += 1;
      guardarCarrito(carrito);
      mostrarCarrito();
    });
  });

  // Botones para eliminar un producto
  contenedor.querySelectorAll(".btn-eliminar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const indice = Number(btn.dataset.indice);
      const nombre = carrito[indice].nombre;
      carrito.splice(indice, 1);
      guardarCarrito(carrito);
      mostrarToast(`"${nombre}" eliminado del carrito`);
      mostrarCarrito();
    });
  });

  // Vaciar todo el carrito
  document.getElementById("btn-vaciar").addEventListener("click", () => {
    guardarCarrito([]);
    mostrarToast("Carrito vaciado");
    mostrarCarrito();
  });

  // Simular finalización de compra
  document.getElementById("btn-finalizar").addEventListener("click", () => {
    const numeroPedido = Math.floor(1000 + Math.random() * 9000);
    guardarCarrito([]);
    mostrarToast("Compra realizada con éxito");
    contenedor.innerHTML = `
      <div class="caja-estado">
        <h2>Pedido #${numeroPedido} confirmado</h2>
        <p>
          Gracias por tu compra de alimentos por un total de <strong>${formatearPrecio(total)}</strong>.
          Tu pedido simulado se procesó correctamente.
        </p>
        <a class="btn btn-principal" href="catalogo.html">Seguir comprando</a>
      </div>
    `;
  });
}

document.addEventListener("DOMContentLoaded", mostrarCarrito);
