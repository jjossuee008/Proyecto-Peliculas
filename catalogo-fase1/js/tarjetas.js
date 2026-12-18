function pintarTarjetas(lista) {
  const contenedor = document.getElementById("catalogo");
  contenedor.textContent = "";

  lista.forEach(function(pelicula) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    tarjeta.dataset.id = pelicula.id;
    tarjeta.dataset.nombre = pelicula.nombre;
    tarjeta.dataset.categoria = pelicula.categoria;
    tarjeta.dataset.valor = pelicula.anio_estreno;

    const nombre = document.createElement("h3");
    nombre.textContent = pelicula.nombre;

    const director = document.createElement("p");
    director.textContent = pelicula.director;

    const anio = document.createElement("p");
    anio.textContent = pelicula.anio_estreno;

    const categoria = document.createElement("p");
    categoria.textContent = pelicula.categoria;

    const actores = document.createElement("p");
    actores.textContent = pelicula.actores.join(", "); 

    const portada = document.createElement("img");
    portada.src = pelicula.portada; 
    portada.alt = "Portada de " + pelicula.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = pelicula.descripcion;

    tarjeta.append(portada, nombre, director, anio, categoria, actores, descripcion);
    contenedor.append(tarjeta);
  });

  actualizarContador();
}
