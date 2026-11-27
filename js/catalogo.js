// Lógica del catálogo con filtro por categoría y orden por precio (catalogo.html)
import { obtenerProductos, crearTarjetaProducto, mostrarToast } from "./main.js";

let todosLosProductos = [];

const grid = document.getElementById("lista-catalogo");
const selectCategoria = document.getElementById("select-categoria");
const selectOrden = document.getElementById("select-orden");
const textoResultados = document.getElementById("contador-resultados");

// Llena el <select> de categorías sin repetir nombres
function llenarCategorias(productos) {
  const categorias = [];
  productos.forEach((p) => {
    if (!categorias.includes(p.categoria)) {
      categorias.push(p.categoria);
    }
  });

  categorias.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    selectCategoria.appendChild(option);
  });
}

// Filtra y ordena la lista según categoría y precio
function filtrarYMostrar() {
  const categoria = selectCategoria.value;
  const orden = selectOrden.value;

  let filtrados = todosLosProductos.filter((p) => {
    return categoria === "todas" || p.categoria === categoria;
  });

  if (orden === "menor-precio") {
    filtrados = [...filtrados].sort((a, b) => a.precio - b.precio);
  } else if (orden === "mayor-precio") {
    filtrados = [...filtrados].sort((a, b) => b.precio - a.precio);
  }

  textoResultados.textContent = `Mostrando ${filtrados.length} producto(s)`;
  grid.innerHTML = "";

  if (filtrados.length === 0) {
    grid.innerHTML = `
      <div class="caja-estado" style="grid-column: 1 / -1;">
        <h3>No hay resultados</h3>
        <p>Prueba seleccionando otra categoría.</p>
      </div>
    `;
    return;
  }

  filtrados.forEach((producto) => {
    const tarjeta = crearTarjetaProducto(producto);
    grid.appendChild(tarjeta);
  });
}

async function iniciarCatalogo() {
  if (!grid) return;

  try {
    todosLosProductos = await obtenerProductos();
    llenarCategorias(todosLosProductos);
    filtrarYMostrar();

    selectCategoria.addEventListener("change", filtrarYMostrar);
    selectOrden.addEventListener("change", filtrarYMostrar);
  } catch (error) {
    console.error(error);
    mostrarToast("No se pudo cargar el catálogo.", "error");
  }
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);
