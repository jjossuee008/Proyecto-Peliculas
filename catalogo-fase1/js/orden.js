// C: Ordenación y detalle

/**
 * Asocia los botones de #orden (data-campo, data-sentido) a la ordenación
 * de las tarjetas existentes, moviéndolas sin crearlas de nuevo.
 */
// C: Ordenación y detalle

function prepararOrden() {
  const contenedor = document.getElementById("catalogo");
  const botones = document.querySelectorAll("#orden button");

  // Guardamos el año como valor de cada tarjeta
  document.querySelectorAll(".tarjeta").forEach(function (tarjeta) {
    const pelicula = catalogo.find(function (p) {
      return p.id === Number(tarjeta.dataset.id);
    });

    tarjeta.dataset.valor = pelicula.anio_estreno;
  });

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {

      const tarjetas = Array.from(
        document.querySelectorAll(".tarjeta")
      );

      const campo = boton.dataset.campo;
      const sentido = boton.dataset.sentido;

      tarjetas.sort(function (a, b) {
        let resultado;

        if (campo === "nombre") {
          resultado = a.dataset.nombre.localeCompare(
            b.dataset.nombre, "es"
          );
        } else {
          resultado = Number(a.dataset.valor) -
                      Number(b.dataset.valor);
        }

        if (sentido === "desc") {
          resultado = -resultado;
        }

        return resultado;
      });

      // Movemos las tarjetas ya existentes
      tarjetas.forEach(function (tarjeta) {
        contenedor.append(tarjeta);
      });

      actualizarContador();
    });
  });
}

function prepararDetalle() {
  const detalle = document.getElementById("detalle");
  const contenido = document.getElementById("contenido-detalle");
  const cerrar = document.getElementById("cerrar-detalle");
  const tarjetas = document.querySelectorAll(".tarjeta");

  tarjetas.forEach(function (tarjeta) {
    tarjeta.addEventListener("click", function () {

      const pelicula = catalogo.find(function (p) {
        return p.id === Number(tarjeta.dataset.id);
      });

      // Limpiamos el detalle anterior
      contenido.textContent = "";

      const nombre = document.createElement("h2");
      const director = document.createElement("p");
      const anio = document.createElement("p");
      const categoria = document.createElement("p");
      const actores = document.createElement("p");
      const descripcion = document.createElement("p");

      nombre.textContent = pelicula.nombre;
      director.textContent = "Director: " + pelicula.director;
      anio.textContent = "Año: " + pelicula.anio_estreno;
      categoria.textContent = "Categoría: " + pelicula.categoria;
      actores.textContent = "Actores: " + pelicula.actores.join(", ");
      descripcion.textContent = pelicula.descripcion;

      contenido.append(nombre, director, anio, categoria,
                       actores, descripcion);

      detalle.classList.remove("oculto");
    });
  });

  cerrar.addEventListener("click", function () {
    detalle.classList.add("oculto");
  });
}