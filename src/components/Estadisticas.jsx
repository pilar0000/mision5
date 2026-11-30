// Datos ilustrativos de nuestra agencia ficticia.

const estadisticas = [

  {
    id: 1,
    valor: "03",
    etiqueta: "Destinos espaciales"
  },

  {
    id: 2,
    valor: "24/7",
    etiqueta: "Asistencia en misión"
  },

  {
    id: 3,
    valor: "100%",
    etiqueta: "Espíritu aventurero"
  },

  {
    id: 4,
    valor: "∞",
    etiqueta: "Posibilidades"
  }

];


export function Estadisticas() {

  return (

    <section
      aria-label="AstroTravel en cifras"

      className="relative overflow-hidden
                 bg-espacio text-white
                 py-16 px-6 lg:px-10"
    >

      {/* Elementos decorativos.
          No aportan información al usuario,
          por eso utilizamos aria-hidden. */}

      <div
        aria-hidden="true"

        className="absolute -top-32 -left-20
                   size-80 rounded-full
                   bg-violeta/20 blur-3xl"
      />


      <div
        aria-hidden="true"

        className="absolute -bottom-32 -right-20
                   size-80 rounded-full
                   bg-estelar/10 blur-3xl"
      />


      {/* Contenido situado sobre el fondo */}

      <div className="relative max-w-7xl mx-auto">

        <p className="mb-10 text-center
                      text-sm font-bold
                      text-galaxia
                      tracking-widest">

          ASTROTRAVEL EN CIFRAS

        </p>


        {/* Dos columnas en móvil.
            Cuatro columnas en escritorio. */}

        <div className="grid grid-cols-2
                        lg:grid-cols-4
                        gap-x-6 gap-y-12">

          {estadisticas.map((estadistica) => (

            <article
              key={estadistica.id}

              className="text-center"
            >

              {/* Degradado aplicado al texto */}

              <p className="text-5xl md:text-6xl
                            font-titulos font-bold
                            bg-linear-to-r
                            from-galaxia to-estelar
                            bg-clip-text
                            text-transparent">

                {estadistica.valor}

              </p>


              <p className="mt-3 text-sm
                            md:text-base
                            text-slate-300">

                {estadistica.etiqueta}

              </p>

            </article>

          ))}

        </div>


        <p className="mt-10 text-center
                      text-xs text-slate-400">

          Concepto ficticio de turismo espacial.

        </p>

      </div>

    </section>

  );

}