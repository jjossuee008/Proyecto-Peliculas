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
  const articulo = document.createElement("article");

  const id = document.createElement("p");
  const nombre = document.createElement("h3");
  const director = document.createElement("p");
  const anio_estreno = document.createElement("p");
  const categoria = document.createElement("p");
  const actores = document.createElement("p");
  const portada = document.createElement("img");
  const descripcion = document.createElement("p");

  for (let i = 0; i < catalogo.length; i++) {
    id.textContent = catalogo[i].id;
    nombre.textContent = catalogo[i].nombre;
    director.textContent = catalogo[i].director;
    anio_estreno.textContent = catalogo[i].anio_estreno;
    categoria.textContent = catalogo[i].categoria;
    actores.textContent = catalogo[i].actores;
    portada.setAttribute("src");
    descripcion.textContent = "Descripción: " + catalogo[i].descripcion;
    articulo.append(portada, nombre, categoria, anio_estreno, director, actores, descripcion, id);
  }
  contenedor.append(articulo);
}
