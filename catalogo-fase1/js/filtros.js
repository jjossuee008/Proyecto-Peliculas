document.addEventListener("DOMContentLoaded", function() {
  const categorias = [];
  const contenedor = document.getElementById("contenedor-botones");

  categorias.forEach(function(cat) {

      let boton = document.createElement("button");
      boton.textContent = cat;
      boton.dataset.categoria = cat;

      boton.addEventListener("click", function(b) {
        
          if (!b.classList.contains("activo")) {
            //Si no esta activo oculta todos los que no coincidan en categoria

            document.querySelectorAll(".boton-filtro").forEach(function (bot) {
              bot.classList.remove("activo");
            });

            document.querySelectorAll(".tarjeta").forEach(function(t) {
              if (t.dataset.categoria !== b.dataset.categoria) {
                  t.classList.add("oculto");
              } else {
                  t.classList.remove("oculto");
              }
            });
            b.classList.add("activo");

            
          } else {
            //Si ya estaba activo deja todas las tarjetas activas
            document.querySelectorAll(".tarjeta").forEach(function(t) {
              t.classList.remove("oculto");
            });
            b.classList.remove("activo");
          }
      });
      contenedor.append(boton);
  });
});