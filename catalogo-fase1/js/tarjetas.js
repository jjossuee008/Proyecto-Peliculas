// A: Tarjetas
//
// Acuerdo con B y C: cada tarjeta es un elemento con la clase "tarjeta"
// y con data-id, data-nombre, data-categoria y data-valor.

/**
 * Vacía #catalogo y crea una tarjeta por cada elemento de la lista
 * (createElement, textContent, dataset). Después llama a actualizarContador().
 * @param {Array} lista - elementos del catálogo
 */
function pintarTarjetas(lista) {
  const contenedor = document.getElementById("catalogo");

  // Limpiamos el contenedor por si se llama más de una vez
  contenedor.innerHTML = "";

  for (let i = 0; i < lista.length; i++) {
    const pelicula = lista[i];
    const articulo = document.createElement("article");
    const portada = document.createElement("img");
    const nombre = document.createElement("h3");
    const categoria = document.createElement("p");
    const anio = document.createElement("p");
    const director = document.createElement("p");
    const actores = document.createElement("p");
    const descripcion = document.createElement("p");

    articulo.classList.add("tarjeta");
    articulo.id = pelicula.id;
    articulo.setAttribute("name", pelicula.nombre);
    articulo.setAttribute("categoria", pelicula.categoria);

    portada.src = "../" + pelicula.portada;
    portada.alt = pelicula.nombre;

    nombre.textContent = pelicula.nombre;

    categoria.textContent = "Categoría: " + pelicula.categoria;

    anio.textContent = "Año: " + pelicula.anio_estreno;

    director.textContent = "Director: " + pelicula.director;

    actores.textContent = "Actores: " + pelicula.actores.join(", ");

    descripcion.textContent = "Descripción: " + pelicula.descripcion;

    articulo.append(portada, nombre, categoria, anio, director, actores, descripcion);

    contenedor.append(articulo);
  }
}
