# Mercado Fresco — Tienda de Productos de Comida

Proyecto web multipágina de una tienda de alimentos y despensa artesanal desarrollado con HTML, CSS y JavaScript (módulos ES6), pensado para ser fácil de entender y explicar.

## Estructura de carpetas

```text
404.html
admin.html
carrito.html
catalogo.html
contacto.html
index.html
producto.html
README.md
css/
  base.css
  components.css
  pages.css
  variables.css
data/
  productos.json
img/
  p1.svg ... p8.svg
js/
  admin.js
  carrito.js
  catalogo.js
  contacto.js
  inicio.js
  main.js
  producto.js
```

## ¿Qué hace cada archivo JavaScript?

- `js/main.js`: Carga `data/productos.json` con `fetch()`, guarda el catálogo editado, el carrito y el modo oscuro en `localStorage`, actualiza el contador del carrito y muestra avisos tipo toast.
- `js/admin.js`: Protege `admin.html` con inicio de sesión (`usuario: admin`, `contraseña: 1234`) y permite agregar, editar, eliminar o restaurar productos.
- `js/inicio.js`: Muestra en `index.html` los productos marcados con `"destacado": true`.
- `js/catalogo.js`: Filtra los alimentos de `catalogo.html` por texto, categoría y orden de precio.
- `js/producto.js`: Lee `?id=` de la URL en `producto.html`, muestra el detalle con selector de cantidad y redirige a `404.html` si el ID no existe.
- `js/carrito.js`: Muestra los productos guardados en `carrito.html`, permite sumar/restar cantidades, eliminar, vaciar el carrito y simular la compra.
- `js/contacto.js`: Valida nombre, correo, asunto y mensaje mínimo en `contacto.html`.

## Cómo ejecutar el proyecto en tu computadora

Como el sitio usa `fetch()` y `<script type="module">`, debes abrirlo con un servidor local (no haciendo doble clic directo al archivo HTML):

1. Abre la carpeta del proyecto en **Visual Studio Code**.
2. Instala la extensión **Live Server**.
3. Haz clic derecho sobre `index.html` y elige **Open with Live Server**.

También puedes iniciarlo desde la terminal con Python:

```bash
python3 -m http.server 8080
```
