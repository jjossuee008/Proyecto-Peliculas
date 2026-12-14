// B: Filtros

/**
 * Crea en #filtros un botón por categoría (sin repetir) y el botón «Todas».
 * Al pulsar, oculta o muestra las tarjetas con la clase "oculto",
 * marca el botón activo y llama a actualizarContador().
 */
function crearFiltros() {
  const categorias = [];
  catalogo.forEach(function(producto) {
    if (!categorias.includes(producto.categoria)) {
      categorias.push(producto.categoria);
    }
  });

  const contenedor = document.getElementById("filtros");

  categorias.forEach(function(cat) {
    const boton = document.createElement("button");
    boton.classList.add("boton-filtro");
    boton.textContent = cat;
    boton.dataset.categoria = cat;

    boton.addEventListener("click", function() {
      const estabaActivo = boton.classList.contains("activo");

      // Desmarca todos los botones
      document.querySelectorAll(".boton-filtro").forEach(function(bot) {
        bot.classList.remove("activo");
      });

      // Si estaba activo muestra todo; si no, filtra por su categoría
      document.querySelectorAll(".tarjeta").forEach(function(t) {
        const ocultar = !estabaActivo && t.dataset.categoria !== boton.dataset.categoria;
        t.classList.toggle("oculto", ocultar);
      });

      if (!estabaActivo) {
        boton.classList.add("activo");
      }
    });

    contenedor.append(boton);
  });
  const botonTodos = document.createElement("button");
  botonTodos.classList.add("boton-filtro", "activo"); // empieza marcado
  botonTodos.textContent = "Todos";
  
  botonTodos.addEventListener("click", function() {
    document.querySelectorAll(".boton-filtro").forEach(function(bot) {
      bot.classList.remove("activo");
    });
  
    document.querySelectorAll(".tarjeta").forEach(function(t) {
      t.classList.remove("oculto");
    });
  
    botonTodos.classList.add("activo");
  });

contenedor.append(botonTodos);
  actualizarContador();
}