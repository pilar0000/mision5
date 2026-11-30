export function Hero() {

  return (

    <section
      id="inicio"

      className="relative overflow-hidden
                 bg-espacio text-white
                 scroll-mt-24"
    >

      {/* Imagen de fondo espacial.
          El degradado permite leer el texto
          aunque la imagen tenga zonas claras. */}

      <div
        aria-hidden="true"

        className="absolute inset-0
                   bg-[url('/images/hero-espacio.jpg')]
                   bg-cover bg-center
                   opacity-50"
      />


      {/* Capa de degradado sobre la imagen */}

      <div
        aria-hidden="true"

        className="absolute inset-0
                   bg-linear-to-r
                   from-espacio
                   via-espacio/80
                   to-espacio/20"
      />


      {/* Contenido principal.
          Usamos relative para situarlo
          por encima del fondo. */}

      <div className="relative max-w-7xl
                      mx-auto px-6 lg:px-10
                      py-24 md:py-32 lg:py-40

                      grid grid-cols-1
                      lg:grid-cols-2
                      items-center gap-12">


        {/* Columna izquierda */}

        <div className="motion-safe:animate-entrada">

          {/* Etiqueta superior */}

          <div className="inline-flex items-center
                          gap-2 px-4 py-2
                          rounded-full
                          border border-galaxia/40
                          bg-violeta/20
                          text-galaxia text-xs
                          font-bold tracking-widest">

            <span className="size-2 rounded-full
                             bg-estelar">
            </span>

            EL FUTURO COMIENZA AQUÍ

          </div>


          {/* Título principal.
              Aumentamos su tamaño según
              la resolución de pantalla. */}

          <h1 className="mt-8 font-titulos
                         font-bold
                         text-5xl md:text-6xl
                         lg:text-7xl
                         leading-tight
                         tracking-tight">

            Explora más allá

            <span className="block
                             bg-linear-to-r
                             from-galaxia
                             to-estelar
                             bg-clip-text
                             text-transparent">

              de la Tierra.

            </span>

          </h1>


          <p className="mt-6 max-w-xl
                        text-lg md:text-xl
                        leading-relaxed
                        text-slate-300">

            Descubre nuevos mundos, contempla
            el universo desde otra perspectiva
            y vive una aventura que nunca
            olvidarás.

          </p>


          {/* Botones de navegación.
              En móvil se colocan verticalmente.
              Desde sm aparecen en horizontal. */}

          <div className="mt-10 flex
                          flex-col sm:flex-row
                          gap-4">

            <a
              href="#destinos"

              className="px-8 py-4 rounded-full
                         bg-violeta text-white
                         text-center font-bold
                         hover:bg-violet-700
                         transition-colors
                         focus-visible:ring-2
                         focus-visible:ring-estelar"
            >

              Explorar destinos →

            </a>


            <a
              href="#experiencia"

              className="px-8 py-4 rounded-full
                         border border-white/30
                         text-center font-medium
                         hover:bg-white/10
                         transition-colors"
            >

              Descubre la experiencia

            </a>

          </div>


          {/* Pequeños detalles informativos */}

          <div className="mt-10 flex flex-wrap
                          gap-x-6 gap-y-3
                          text-sm text-slate-300">

            <span>✦ Turismo espacial</span>

            <span>✦ Experiencias exclusivas</span>

            <span>✦ Nuevos horizontes</span>

          </div>

        </div>


        {/* Columna derecha.
            Tarjeta inspirada en los paneles
            de control de una nave espacial. */}

        <aside className="max-w-sm w-full
                          lg:justify-self-end
                          rounded-3xl p-6
                          border border-white/20
                          bg-white/10
                          backdrop-blur-md
                          motion-safe:animate-entrada">

          <div className="flex justify-between
                          items-center gap-3">

            <span className="text-xs
                             tracking-widest
                             text-galaxia">

              CENTRO DE MISIONES

            </span>

            <span className="size-3 rounded-full
                             bg-estelar">
            </span>

          </div>


          <div className="my-8 text-center">

            <span className="text-7xl">
              🪐
            </span>

            <h2 className="mt-5 text-2xl
                           font-bold">

              Próxima aventura

            </h2>

            <p className="mt-2 text-slate-300">

              El universo te espera.

            </p>

          </div>


          <div className="border-t
                          border-white/20 pt-5
                          flex justify-between
                          gap-4">

            <div>

              <p className="text-xs text-slate-300">
                ESTADO
              </p>

              <p className="mt-1 text-estelar
                            font-bold">

                Preparado

              </p>

            </div>


            <div className="text-right">

              <p className="text-xs text-slate-300">

                MISIÓN

              </p>

              <p className="mt-1 font-bold">

                AT-001

              </p>

            </div>

          </div>

        </aside>

      </div>

    </section>

  );

}