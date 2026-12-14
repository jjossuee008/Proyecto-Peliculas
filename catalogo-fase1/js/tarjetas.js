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
  contenedor.innerHTML = "";

  lista.forEach(function(pelicula) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    tarjeta.dataset.id = pelicula.id;
    tarjeta.dataset.nombre = pelicula.nombre;
    tarjeta.dataset.categoria = pelicula.categoria;
    tarjeta.dataset.valor = pelicula.anio;

    const nombre = document.createElement("h3");
    nombre.textContent = pelicula.nombre;

    const director = document.createElement("p");
    director.textContent = pelicula.director;

    const anio = document.createElement("p");
    anio.textContent = pelicula.anio_estreno;

    const categoria = document.createElement("p");
    categoria.textContent = pelicula.categoria;

    const actores = document.createElement("p");
    actores.textContent = pelicula.actores; 

    const imagen = document.createElement("img");
    imagen.src = "../" + pelicula.portada; 
    imagen.alt = "Portada de " + pelicula.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = pelicula.descripcion;

    tarjeta.append(imagen, nombre, director, anio, categoria, actores, descripcion);
    contenedor.append(tarjeta);
    actualizarContador();
  });
}
