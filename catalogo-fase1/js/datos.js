// Datos del catálogo.
// Sustituid estos ejemplos por entre 20 y 30 elementos de vuestra temática,
// con los mismos campos.

// Datos del catálogo: películas.

const catalogo = [
  {
    id: 1,
    nombre: "Terminator 2: El juicio final",
    director: "James Cameron",
    anio_estreno: 1991,
    categoria: "Acción",
    actores: ["Arnold Schwarzenegger", "Linda Hamilton", "Edward Furlong"],
    portada: "../img/terminator-2.jpg",
    descripcion: "Un robot del futuro protege a un niño que será clave para salvar a la humanidad."
  },
  {
    id: 2,
    nombre: "Toy Story",
    director: "John Lasseter",
    anio_estreno: 1995,
    categoria: "Animación",
    actores: ["Tom Hanks", "Tim Allen"],
    portada: "../img/toy-story.jpg",
    descripcion: "Los juguetes de un niño cobran vida cuando nadie los ve, y la llegada de uno nuevo despierta celos."
  },
  {
    id: 3,
    nombre: "El resplandor",
    director: "Stanley Kubrick",
    anio_estreno: 1980,
    categoria: "Terror",
    actores: ["Jack Nicholson", "Shelley Duvall", "Danny Lloyd"],
    portada: "../img/resplandor.jpg",
    descripcion: "Un escritor cuida un hotel aislado durante el invierno y poco a poco pierde la cordura."
  },
  {
    id: 4,
    nombre: "Campeones",
    director: "Javier Fesser",
    anio_estreno: 2018,
    categoria: "Comedia",
    actores: ["Javier Gutiérrez", "Athenea Mata", "Juan Margallo"],
    portada: "../img/campeones.jpg",
    descripcion: "Un entrenador de baloncesto es condenado a entrenar a un equipo de jugadores con discapacidad intelectual."
  },
  {
    id: 5,
    nombre: "Interstellar",
    director: "Christopher Nolan",
    anio_estreno: 2014,
    categoria: "Ciencia ficción",
    actores: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    portada: "../img/interstellar.jpg",
    descripcion: "Un grupo de astronautas cruza un agujero de gusano en busca de un nuevo hogar para la humanidad."
  },
  {
    id: 6,
    nombre: "Gladiator",
    director: "Ridley Scott",
    anio_estreno: 2000,
    categoria: "Acción",
    actores: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"],
    portada: "../img/gladiator.jpg",
    descripcion: "Un general romano traicionado acaba como esclavo y lucha como gladiador para vengarse del emperador."
  },
  {
    id: 7,
    nombre: "Scream",
    director: "Wes Craven",
    anio_estreno: 1996,
    categoria: "Terror",
    actores: ["Neve Campbell", "Courteney Cox", "David Arquette"],
    portada: "../img/scream.jpg",
    descripcion: "Un asesino enmascarado aterroriza a un grupo de estudiantes con llamadas sobre películas de terror."
  },
  {
    id: 8,
    nombre: "Torrente, el brazo tonto de la ley",
    director: "Santiago Segura",
    anio_estreno: 1998,
    categoria: "Comedia",
    actores: ["Santiago Segura", "Javier Cámara", "Neus Asensi"],
    portada: "../img/torrente-1.jpg",
    descripcion: "Un policía vago y desastroso descubre una red de narcotraficantes en su barrio de Madrid."
  },
  {
    id: 9,
    nombre: "El viaje de Chihiro",
    director: "Hayao Miyazaki",
    anio_estreno: 2001,
    categoria: "Animación",
    actores: ["Rumi Hiiragi", "Miyu Irino"],
    portada: "../img/viaje-chihiro.jpg",
    descripcion: "Una niña queda atrapada en un mundo de espíritus y tiene que trabajar para salvar a sus padres."
  },
  {
    id: 10,
    nombre: "Alien, el octavo pasajero",
    director: "Ridley Scott",
    anio_estreno: 1979,
    categoria: "Ciencia ficción",
    actores: ["Sigourney Weaver", "Tom Skerritt", "John Hurt"],
    portada: "../img/alien.jpg",
    descripcion: "La tripulación de una nave espacial responde a una señal y una criatura entra a bordo."
  },
  {
    id: 11,
    nombre: "Jungla de cristal",
    director: "John McTiernan",
    anio_estreno: 1988,
    categoria: "Acción",
    actores: ["Bruce Willis", "Alan Rickman", "Bonnie Bedelia"],
    portada: "../img/jungla-cristal.jpg",
    descripcion: "Un policía queda atrapado en un rascacielos tomado por unos terroristas en Nochebuena."
  },
  {
    id: 12,
    nombre: "El orfanato",
    director: "J. A. Bayona",
    anio_estreno: 2007,
    categoria: "Terror",
    actores: ["Belén Rueda", "Fernando Cayo", "Geraldine Chaplin"],
    portada: "../img/orfanato.jpg",
    descripcion: "Una mujer vuelve al orfanato donde se crio y su hijo empieza a hablar con amigos invisibles."
  },
  {
    id: 13,
    nombre: "Ocho apellidos vascos",
    director: "Emilio Martínez-Lázaro",
    anio_estreno: 2014,
    categoria: "Comedia",
    actores: ["Dani Rovira", "Clara Lago", "Karra Elejalde"],
    portada: "../img/ocho-apellidos.jpg",
    descripcion: "Un sevillano se hace pasar por vasco para conquistar a una chica de Euskadi."
  },
  {
    id: 14,
    nombre: "WALL·E",
    director: "Andrew Stanton",
    anio_estreno: 2008,
    categoria: "Animación",
    actores: ["Ben Burtt", "Elissa Knight", "Jeff Garlin"],
    portada: "../img/wall-e.jpg",
    descripcion: "Un pequeño robot que limpia la Tierra abandonada se enamora de una robot exploradora."
  },
  {
    id: 15,
    nombre: "Regreso al futuro",
    director: "Robert Zemeckis",
    anio_estreno: 1985,
    categoria: "Ciencia ficción",
    actores: ["Michael J. Fox", "Christopher Lloyd", "Lea Thompson"],
    portada: "../img/regreso-futuro.jpg",
    descripcion: "Un adolescente viaja por accidente a 1955 en un coche convertido en máquina del tiempo."
  },
  {
    id: 16,
    nombre: "Top Gun: Maverick",
    director: "Joseph Kosinski",
    anio_estreno: 2022,
    categoria: "Acción",
    actores: ["Tom Cruise", "Miles Teller", "Jennifer Connelly"],
    portada: "../img/top-gun-maverick.jpg",
    descripcion: "Un piloto veterano vuelve a la escuela Top Gun para entrenar a jóvenes pilotos en una misión peligrosa."
  },
  {
    id: 17,
    nombre: "Déjame salir",
    director: "Jordan Peele",
    anio_estreno: 2017,
    categoria: "Terror",
    actores: ["Daniel Kaluuya", "Allison Williams", "Catherine Keener"],
    portada: "../img/dejame-salir.jpg",
    descripcion: "Un joven visita a la familia de su novia y descubre que esconden algo inquietante."
  },
  {
    id: 18,
    nombre: "Torrente 2: Misión en Marbella",
    director: "Santiago Segura",
    anio_estreno: 2001,
    categoria: "Comedia",
    actores: ["Santiago Segura", "Gabino Diego", "Tony Leblanc"],
    portada: "../img/torrente-2.jpg",
    descripcion: "Torrente, ya fuera de la policía, se hace detective en Marbella y se enfrenta a un mafioso que amenaza la ciudad."
  },
  {
    id: 19,
    nombre: "Los Increíbles",
    director: "Brad Bird",
    anio_estreno: 2004,
    categoria: "Animación",
    actores: ["Craig T. Nelson", "Holly Hunter", "Samuel L. Jackson"],
    portada: "../img/increibles.jpg",
    descripcion: "Una familia de superhéroes retirados vuelve a la acción para salvar el mundo."
  },
  {
    id: 20,
    nombre: "Origen",
    director: "Christopher Nolan",
    anio_estreno: 2010,
    categoria: "Ciencia ficción",
    actores: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    portada: "../img/origen.jpg",
    descripcion: "Un ladrón que roba secretos entrando en los sueños recibe el encargo de implantar una idea."
  }
];