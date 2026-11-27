// Lógica de la página de inicio (index.html)
import { obtenerProductos, crearTarjetaProducto, mostrarToast } from "./main.js";

async function mostrarDestacados() {
  const contenedor = document.getElementById("lista-destacados");
  if (!contenedor) return;

  try {
    const productos = await obtenerProductos();
    // Filtramos solo los productos que tienen destacado: true
    const destacados = productos.filter((p) => p.destacado === true);

    contenedor.innerHTML = "";

    destacados.forEach((producto) => {
      const tarjeta = crearTarjetaProducto(producto);
      contenedor.appendChild(tarjeta);
    });
  } catch (error) {
    console.error(error);
    mostrarToast("Error al cargar los productos destacados.", "error");
    contenedor.innerHTML = `
      <div class="caja-estado">
        <h3>No se pudieron cargar los productos</h3>
        <p>Recuerda abrir el proyecto usando un servidor local como Live Server.</p>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", mostrarDestacados);
