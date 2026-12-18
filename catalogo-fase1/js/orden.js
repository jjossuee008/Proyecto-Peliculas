// C: Ordenación y detalle

/**
 * Asocia los botones de #orden (dataset-campo, dataset-sentido) a la ordenación
 * de las tarjetas existentes, moviéndolas sin crearlas de nuevo.
 */
function prepararOrden() {
  const orden = document.getElementById("orden");
  const botones = orden.querySelectorAll("button");
  const contenedor = document.getElementById("catalogo");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      let campo = boton.dataset.campo;
      let sentido = boton.dataset.sentido;
      const tarjetas = Array.from(document.querySelectorAll(".tarjeta"));

      switch(campo){
        case "nombre":
          switch(sentido){
            case "asc":
                tarjetas.sort((a, b) => a.dataset.nombre.localeCompare(b.dataset.nombre));
                break;
            case "desc":
                tarjetas.sort((a, b) => b.dataset.nombre.localeCompare(a.dataset.nombre));
                break;
          }
          break;
           
        case "valor":
          switch(sentido){
            case "asc":
                tarjetas.sort((a, b) => Number(a.dataset.valor) - Number(b.dataset.valor));
                break;
            case "desc":
                tarjetas.sort((a, b) => Number(b.dataset.valor) - Number(a.dataset.valor));
                break;
          }
          break;
      }


      tarjetas.forEach(tarjeta => {
          contenedor.append(tarjeta);
      })
    });
  })
  
}

/**
 * Al pulsar una tarjeta, muestra su detalle en #detalle
 * (quitando la clase "oculto"). El botón #cerrar-detalle lo oculta.
 */
function prepararDetalle() {
  const detalle = document.getElementById("detalle");
  

}
