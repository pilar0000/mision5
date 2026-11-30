// Información de los destinos espaciales.
//
// Separamos los datos de la interfaz
// para que sea más sencillo añadir
// nuevos destinos en el futuro.
//
// Los viajes, precios y duraciones
// son ficticios.

export const destinos = [

  {
    id: 1,

    nombre: "La Luna",

    mision: "MISIÓN 01",

    subtitulo: "Nuestro satélite natural",

    descripcion:
      "Camina sobre la superficie lunar y contempla la Tierra desde una perspectiva inolvidable.",

    imagen: "/images/luna.jpg",

    duracion: "7 días",

    distancia: "384.400 km",

    precio: "49.900 €",

    dificultad: "Principiante",

    destacado: true
  },


  {
    id: 2,

    nombre: "Marte",

    mision: "MISIÓN 02",

    subtitulo: "El planeta rojo",

    descripcion:
      "Explora paisajes rojizos, enormes montañas y los misterios del planeta más fascinante.",

    imagen: "/images/marte.jpg",

    duracion: "180 días",

    distancia: "Variable",

    precio: "89.900 €",

    dificultad: "Avanzado",

    destacado: false
  },


  {
    id: 3,

    nombre: "Saturno",

    mision: "MISIÓN 03",

    subtitulo: "El gigante de los anillos",

    descripcion:
      "Contempla desde una nave espacial los impresionantes anillos de uno de los gigantes del sistema solar.",

    imagen: "/images/saturno.jpg",

    duracion: "Expedición orbital",

    distancia: "Variable",

    precio: "149.900 €",

    dificultad: "Experto",

    destacado: false
  }

];